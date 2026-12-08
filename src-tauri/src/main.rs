#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{
    webview::NewWindowResponse,
    Manager, Url, WebviewUrl, WebviewWindowBuilder,
};
use tauri_plugin_opener::OpenerExt;

fn local_asset(url: &Url) -> bool {
    matches!(
        (url.scheme(), url.host_str(), url.port()),
        ("tauri", Some("localhost"), None)
            | ("https" | "http", Some("tauri.localhost"), None)
    ) && url.username().is_empty()
        && url.password().is_none()
}

fn reference_link(url: &Url) -> bool {
    url.scheme() == "https"
        && url.username().is_empty()
        && url.password().is_none()
        && url.port().is_none()
        && matches!(
            url.host_str(),
            Some(
                "openstax.org"
                    | "creativecommons.org"
                    | "lucaspalharesbarbosa.github.io"
            )
        )
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let handle = app.handle().clone();
            let nav_handle = handle.clone();
            WebviewWindowBuilder::new(app, "main", WebviewUrl::App("index.html".into()))
                .title("Atlas Human")
                .inner_size(1330.0, 870.0)
                .min_inner_size(610.0, 500.0)
                .on_navigation(move |url| {
                    if local_asset(url) {
                        return true;
                    }
                    if reference_link(url) {
                        if let Err(err) = nav_handle.opener().open_url(url.as_str(), None::<&str>) {
                            eprintln!("Could not open reference: {err}");
                        }
                    }
                    false
                })
                .on_new_window(move |url, _| {
                    if reference_link(&url) {
                        if let Err(err) = handle.opener().open_url(url.as_str(), None::<&str>) {
                            eprintln!("Could not open reference: {err}");
                        }
                    } else if local_asset(&url) {
                        // The bundled attribution uses ordinary same-window navigation.
                        // Never create a second webview with unneeded permissions.
                        if let Some(main) = handle.get_webview_window("main") {
                            let _ = main.navigate(url);
                        }
                    }
                    NewWindowResponse::Deny
                })
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("could not run Atlas Human");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_embedded_assets_can_navigate_in_the_app() {
        for (url, expected) in [
            ("tauri://localhost/index.html", true),
            ("http://tauri.localhost/index.html", true),
            ("https://tauri.localhost/index.html", true),
            ("https://tauri.localhost.example.com/index.html", false),
            ("http://tauri.localhost:9000/index.html", false),
            ("http://localhost/file", false),
            ("file:///etc/passwd", false),
            ("https://openstax.org/", false),
        ] {
            assert_eq!(local_asset(&Url::parse(url).unwrap()), expected, "{url}");
        }
    }

    #[test]
    fn explicit_reference_destinations_are_allowlisted() {
        for (url, expected) in [
            ("https://openstax.org/books/anatomy-and-physiology-2e/", true),
            ("https://creativecommons.org/licenses/by-sa/4.0/", true),
            ("https://lucaspalharesbarbosa.github.io/astronaut-health-intelligence-platform/data/anatomy-assets", true),
            ("https://openstax.org.evil.test/", false),
            ("https://evil.test@openstax.org/", false),
            ("http://openstax.org/", false),
        ] {
            assert_eq!(reference_link(&Url::parse(url).unwrap()), expected, "{url}");
        }
    }
}
