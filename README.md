# miniapp 🧩

This is a **React Native** project configured as a **Micro-Frontend (Remote)** using **Module Federation** and **Zephyr Cloud**. It is designed to export independent components (such as `TaskWidget`) that will be dynamically consumed at runtime by the main application (Host), `taskapp`.

---

## 🎯 MiniApp Purpose

The `miniapp` acts as a statistics module focused on user engagement. Its main exposed component is the `TaskWidget` — an interactive "Task Statistics" card that receives real-time props from the main application (such as the number of added tasks via `taskCount`) and displays that data to the user.

In a real corporate scenario, having this feature isolated in a "MiniApp" would allow an entire squad focused on metrics and marketing to build visual innovations in this widget in parallel and completely independently from the core application team.

## 💡 The Implementation Experience

Implementing this Micro-Frontend architecture in the mobile ecosystem with React Native (orchestrated by **Module Federation** and **Zephyr Cloud**) brings tangible benefits to the development workflow:

- **Genuine Decoupling:** Unlike a traditional "monorepo" where everything results in one giant build, the MiniApp and HostApp have fully autonomous lifecycles.
- **Productivity with Fast Refresh:** The local experience feels like magic. Saving any UI or logic change inside `miniapp/src/TaskWidget.tsx` makes the main application (`taskapp`) reflect the new interface instantly, thanks to the communication between the Metro Bundlers' ports.
- **Over-The-Air (OTA) Updates:** The biggest superpower of this integration. If a visual bug is found in the widget, the fix happens only in the miniapp repository with a new deploy to Zephyr Cloud. End users receive the update the next time they open the host app — bypassing the lengthy App Store and Google Play approval cycles.
- **Interface Resilience:** Since remote components are safely injected using `React.lazy` and `Suspense`, if the MiniApp server fails, only the widget becomes unavailable (displaying a friendly fallback UI), while the core `taskapp` continues working without crashing.

---

## 🏗️ How the Architecture Works (Module Federation)

The `miniapp` is not installed into the main application via `npm install` or `yarn add`. Instead, it operates independently and makes its components available over the network at runtime.

Here is a step-by-step explanation of how the connection happens under the hood:

### 1. Configured as a "Remote" (The Provider)

In the `metro.config.js` file, we use `@module-federation/metro` and `zephyr-metro-plugin` to configure the Metro bundler.
We define the module name as `miniapp` and specify exactly which components we want to export to the outside world using the `exposes` property:

```javascript
const zephyrConfig = await withZephyr()({
  name: 'miniapp',
  filename: 'miniapp.bundle',
  exposes: {
    './TaskWidget': './src/TaskWidget.tsx',
  },
  // ...
});
```

### 2. Shared Dependencies

To prevent the main application from downloading React or React Native twice (which would cause state bugs and increase the app's bundle size), we declare these libraries as `shared` with `singleton: true` in the Zephyr configuration. This ensures that the `miniapp` uses the exact same in-memory instance as the Host application.

### 3. Cloud Integration (Zephyr)

The `react-native.config.js` file has a custom command injected (`bundle-mf-remote`). This command allows the CI/CD pipeline to build exclusively this Mini-App and deploy it Over-The-Air directly to Zephyr Cloud, without needing to recompile or touch the Host App. The Host App will automatically receive the updated `TaskWidget` the next time it is opened.

---

## 🚀 Running the Project Locally

To test the ecosystem locally, we need to ensure that the `miniapp`'s Metro Bundler server is running on a specific port that `taskapp` expects (port `8082`).

### Step 1: Start the Mini-App (Remote) Server

Open a terminal window in the `miniapp` folder and install the dependencies:

```bash
cd miniapp
yarn install
```

Start the Metro server on port 8082:

```bash
npx react-native start --port 8082
```

> **Note:** It is crucial to keep this terminal open. It will serve the `TaskWidget` JavaScript files to the main application.

### Step 2: Start the TaskApp (Host) Server

Open **another terminal window** and navigate to the main application folder (`taskapp`):

```bash
cd ../taskapp
yarn install
npx react-native start
```

### Step 3: Run the Main Application on an Emulator/Device

Still inside the `taskapp` folder (in a third terminal tab or after closing the Metro server temporarily to run the build), compile and run the application for Android or iOS:

```bash
# For Android
npx react-native run-android

# For iOS
npx react-native run-ios
```

### 🎉 What will happen?

When `taskapp` opens, it will request the `TaskWidget` component via the local network on port `8082`. You will see a brief loading state (via React Suspense) and then the `miniapp`'s widget will be injected and rendered natively inside the main application. Any changes you make to `miniapp/src/TaskWidget.tsx` while the servers are running will be reflected immediately in the Host via Fast Refresh!

---

## 📚 Useful MiniApp Scripts

- `yarn start`: Starts the Metro server (remember to add `--port 8082` when running alongside the Host app).
- `yarn lint`: Checks for code formatting issues in the project.
- `yarn test`: Runs the test suite with Jest.
- `npx react-native bundle-mf-remote`: Bundles and deploys the MiniApp directly to Zephyr Cloud (requires a linked Git repository with a remote origin).
