import Foundation
import StoreKit
import UIKit
import Capacitor

/// お題パックの支払い(買い切りの商品だけ)。金額の表示も支払いの画面も、全部Appleの物を使う。
/// 持っているかどうかは、Appleが署名した記録(currentEntitlements)だけで決める。
final class PackStore {
    enum Outcome: String { case bought, pending, cancelled }
    enum Failure: Error { case notFound, unverified }

    private var updates: Task<Void, Never>?

    /// アプリの外で変わった分(保護者の承認、コードの利用、返金、別の端末での購入)を受け取る
    func listen(_ changed: @escaping ([String]) -> Void) {
        updates?.cancel()
        updates = Task { [weak self] in
            for await result in StoreKit.Transaction.updates {
                if case .verified(let transaction) = result { await transaction.finish() }
                guard let self else { return }
                changed(await self.owned())
            }
        }
    }

    deinit { updates?.cancel() }

    func products(_ ids: [String]) async throws -> [Product] { try await Product.products(for: ids) }

    /// 今持っている商品の番号。返金や取り消しになった物は入らない
    func owned() async -> [String] {
        var ids = Set<String>()
        for await result in StoreKit.Transaction.currentEntitlements {
            if case .verified(let t) = result, t.revocationDate == nil, t.productType == .nonConsumable { ids.insert(t.productID) }
        }
        return ids.sorted()
    }

    func buy(_ id: String) async throws -> Outcome {
        guard let product = try await Product.products(for: [id]).first else { throw Failure.notFound }
        switch try await product.purchase() {
        case .success(.verified(let transaction)):
            await transaction.finish()
            return .bought
        case .success(.unverified): throw Failure.unverified
        case .pending: return .pending
        case .userCancelled: return .cancelled
        @unknown default: return .cancelled
        }
    }

    func restore() async throws { try await AppStore.sync() }
}

/// 画面(topics.js)から呼ぶ入口
@objc(PackStorePlugin)
public class PackStorePlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "PackStorePlugin"
    public let jsName = "PackStore"
    public let pluginMethods: [CAPPluginMethod] = ["products", "owned", "buy", "restore", "redeem"].map {
        CAPPluginMethod(name: $0, returnType: CAPPluginReturnPromise)
    }
    private let store = PackStore()

    override public func load() {
        store.listen { [weak self] ids in self?.notifyListeners("owned", data: ["products": ids]) }
    }

    @objc func products(_ call: CAPPluginCall) {
        let ids = (call.getArray("ids") ?? []).compactMap { $0 as? String }
        Task {
            do { call.resolve(["products": try await store.products(ids).map { ["id": $0.id, "price": $0.displayPrice] }]) }
            catch { call.reject("products", nil, error) }
        }
    }

    @objc func owned(_ call: CAPPluginCall) {
        Task { call.resolve(["products": await store.owned()]) }
    }

    @objc func buy(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { call.reject("id"); return }
        Task {
            do {
                let outcome = try await store.buy(id)
                call.resolve(["state": outcome.rawValue, "products": await store.owned()])
            } catch { call.reject("buy", nil, error) }
        }
    }

    @objc func restore(_ call: CAPPluginCall) {
        Task {
            do { try await store.restore(); call.resolve(["products": await store.owned()]) }
            catch { call.reject("restore", nil, error) }
        }
    }

    /// Appleのコード入力の画面を出す。使われたら updates で届く
    @objc func redeem(_ call: CAPPluginCall) {
        Task { @MainActor in
            guard let scene = self.bridge?.viewController?.view.window?.windowScene else { call.reject("scene"); return }
            do { try await AppStore.presentOfferCodeRedeemSheet(in: scene); call.resolve() }
            catch { call.reject("redeem", nil, error) }
        }
    }
}
