import XCTest
import StoreKit
import StoreKitTest
@testable import App

/// Appleの試験用のお店で、本物と同じ呼び方の支払いを動かす。お金は動かない
final class PackStoreTests: XCTestCase {
    private var session: SKTestSession!
    private let ids = ["pack.koi", "pack.ao", "pack.moshimo", "pack.all3"]

    override func setUpWithError() throws {
        session = try SKTestSession(configurationFileNamed: "Packs")
        session.resetToDefaultState(); session.clearTransactions(); session.disableDialogs = true
    }
    override func tearDown() { session.clearTransactions() }

    func test商品と値段が読める() async throws {
        let products = try await PackStore().products(ids)
        XCTAssertEqual(Set(products.map(\.id)), Set(ids))
        XCTAssertEqual(products.first { $0.id == "pack.koi" }?.price, 300)
        XCTAssertEqual(products.first { $0.id == "pack.all3" }?.price, 700)
        for p in products { XCTAssertEqual(p.type, .nonConsumable) }
    }

    func test買うと持ち物になり_返金で消える() async throws {
        let store = PackStore()
        let before = await store.owned(); XCTAssertEqual(before, [])
        let outcome = try await store.buy("pack.koi"); XCTAssertEqual(outcome, .bought)
        let after = await store.owned(); XCTAssertEqual(after, ["pack.koi"])
        let id = try XCTUnwrap(session.allTransactions().first?.identifier)
        try session.refundTransaction(identifier: id)
        var left = await store.owned()
        for _ in 0..<50 where !left.isEmpty { try await Task.sleep(nanoseconds: 100_000_000); left = await store.owned() }
        XCTAssertEqual(left, [])
    }

    func test承認待ちは持ち物にならず_承認で届く() async throws {
        session.askToBuyEnabled = true
        let store = PackStore(), arrived = expectation(description: "承認のあとに届く")
        arrived.assertForOverFulfill = false
        store.listen { if $0.contains("pack.ao") { arrived.fulfill() } }
        let outcome = try await store.buy("pack.ao"); XCTAssertEqual(outcome, .pending)
        let now = await store.owned(); XCTAssertEqual(now, [])
        let id = try XCTUnwrap(session.allTransactions().first?.identifier)
        try session.approveAskToBuyTransaction(identifier: id)
        await fulfillment(of: [arrived], timeout: 20)
    }

    func testない商品は買えない() async {
        do { _ = try await PackStore().buy("pack.nothing"); XCTFail("止まるはず") } catch {}
        let now = await PackStore().owned(); XCTAssertEqual(now, [])
    }
}
