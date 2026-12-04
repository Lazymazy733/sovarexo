# Sovarexo

**Sovarexo** is a lightweight, zero-dependency, browser-based productivity suite that unifies **Search**, **Mail**, **File Management**, and **AI tools** into a single local-first workspace.

🌐 **Live Demo:** [lazymazy733.github.io/sovarexo](https://github.io)

---

## ✨ Features

- **Unified Workspace:** Switch seamlessly between **Home**, **Search**, **Mail**, **Files**, and **AI** modules in one interface.
- **Quick Command Palette:** Press `⌘K` (or `Ctrl+K`) for instant navigation and search across your workspace.
- **Local-First & Zero Lock-In:** Your data stays in your browser with built-in storage usage tracking, full **JSON export/import**, and one-click data clearing.
- **Cloud Backup Support:** Optional **Google Drive** backup integration to keep your workspace portable across devices.
- **Zero-Build Architecture:** Built as a clean, inspectable static web app (`index.html`) that can be hosted anywhere without complex build pipelines.

---

## 🚀 Quick Start / Self-Hosting

Because Sovarexo requires no build step or backend dependencies, you can run it locally or deploy it in seconds:

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd sovarexo
   ```
2. **Open in your browser:**
   Open `index.html` directly in any modern web browser, or serve it with any static file server:
   ```bash
   npx serve .
   ```

---

## 🗺️ Roadmap

- [ ] Modularize core UI components and state management
- [ ] Expand API connectors for Mail and AI workflows
- [ ] Add automated end-to-end tests for JSON import/export and Google Drive backup
- [ ] Improve keyboard accessibility and mobile responsiveness

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome! Feel free to open an issue or submit a pull request on GitHub.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and licensed under the terms of the [LICENSE](./LICENSE) file in this repository.
