import SwiftUI
import Capacitor

/// アプリの中に書いた部品(お題パックの支払い)を、画面が読みこまれる前につなぐ
final class AppViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(PackStorePlugin())
    }
}

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        AppViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}
