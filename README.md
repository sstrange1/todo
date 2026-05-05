# TodoApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## Getting Started

### Clone the Repository
To clone this project from GitHub, run:

```bash
git clone https://github.com/sstrange1/todo.git
cd todo
```

### Install Dependencies
Once cloned, install the required dependencies:

```bash
npm install
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Running from Another Device

To access the development server from another device on the same network, follow these steps:

### Step 1: Find Your Machine's IP Address
On your development machine, open a terminal and run:

**Windows (Command Prompt or PowerShell):**
```bash
ipconfig
```
Look for the IPv4 address under your network adapter (usually looks like `192.168.x.x` or `10.x.x.x`)

**Mac/Linux:**
```bash
ifconfig
```
or
```bash
hostname -I
```

### Step 2: Start the Development Server with Network Access
Run the dev server with the `--host` flag to allow external connections:

```bash
ng serve --host 0.0.0.0 --poll 2000
```

Or if you want to specify your IP address explicitly:
```bash
ng serve --host 192.168.x.x --poll 2000
```
(Replace `192.168.x.x` with your actual IP address)

### Step 3: Access from Another Device
On the other device connected to the same network, open a browser and navigate to:
```
http://YOUR_MACHINE_IP:4200
```

**Example:** If your machine's IP is `192.168.1.100`, navigate to `http://192.168.1.100:4200`

### Troubleshooting

- **Firewall Issues:** Make sure your firewall allows incoming connections on port 4200
- **Different Network:** Ensure both devices are connected to the same WiFi network
- **Port Already in Use:** If port 4200 is busy, specify a different port:
  ```bash
  ng serve --host 0.0.0.0 --port 4300 --poll 2000
  ```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
