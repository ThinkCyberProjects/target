# Target Tool

**Target** is a lightweight, bash-based IP management utility crafted for red teams and security professionals. It lets you name, store, and retrieve IP addresses on-the-fly, making enumeration and exploitation faster and more organized.

> No bloated dependencies. No database. Just sharp, shell-native command-line efficiency.

---

## Features

-  Store IPs under human-readable names
-  Auto-discover local /24 ranges
-  Export saved targets to a file
-  Instantly integrate with `nmap`, `nxc`, `enum4linux`, and others
-  Easy uninstall, clean session clearing

---

## Installation

```bash
git clone https://github.com/ThinkCyberProjects/target.git
cd target
sudo bash setup.sh

# You can safely delete the cloned target/ directory after installation — the tool is fully installed to /opt/target.
```

---

## Usage

```bash
target <name> [ip]    # Save IP under a name, or retrieve IP by name
target all            # List all stored targets
target rng            # Auto-detect local /24s and save as $rng
target delete <name>  # Delete a saved target
target clear          # Remove all targets
target export         # Export all targets to timestamped file
target uninstall      # Completely remove the tool
```

---

## Examples

### Save and Retrieve
```bash
target web 10.10.10.5
target dc1 192.168.56.100

echo $web   # Outputs 10.10.10.5
echo $dc1   # Outputs 192.168.56.100
```

### Integration with Tools

#### **Nmap**
```bash
nmap -sC -sV -Pn $web
nmap -p- $dc1
nmap -iL <(echo $rng | tr ' ' '\n')
```

#### **NXC (Netexec / CrackMapExec)**
```bash
nxc smb $dc1 -u admin -p 'Summer2024!'
nxc smb $rng --shares
```

#### **Enum4linux**
```bash
enum4linux -a $dc1
```

#### **Hydra, Nikto, Curl, Gobuster, etc.**
```bash
hydra -l admin -P rockyou.txt smb://$web
nikto -h http://$web
curl http://$web/index.php
```

#### **Export for Notes or Reporting**
```bash
target export  # Saves IP list with names to a .txt file
```

---

## Uninstall
```bash
target uninstall
```
This removes all aliases, scripts, and variables. No trace left.

---

## Who is this for?
- Red Team Operators
- CTF Players
- Penetration Testers
- OSCP/CRTP/CRTO candidates who want clean opsec tooling

---

## License
MIT License (do what you want, but don't be evil)

---

## ⚡️ Pro Tip
Use `target rng` early in your engagement to auto-populate `$rng` with active /24s for use in bulk scanning.

```bash
nmap -sn $rng
```

---


---

## Avatar Builder Page (React + Three.js)

This repository now includes a front-end avatar customization page built with React, `@react-three/fiber`, and `@react-three/drei`.

### Run locally

```bash
npm install
npm run dev
```

Then open the Vite URL (usually `http://localhost:5173`).

### How avatar selection works

- Three base avatars are defined in `src/data/avatars.ts`.
- Clicking a card in the selector updates `config.avatarId`.
- The preview scene re-renders and loads the selected base `.glb` model.

### How item selection works

- Glasses and shirts are selected from dropdowns in the controls panel.
- The active IDs (`glassesId`, `shirtId`) are kept in a single `AvatarConfig` object.
- On change, the active avatar preview updates immediately by loading/swapping the matching GLB assets.

### How hair color is applied

- Hair color is stored as `config.hairColor`.
- `AvatarModel` traverses meshes and looks for hair mesh names like `Hair`, `hair_mesh`, or names containing `hair`.
- If a color-capable material is found, it applies the selected color directly to that material.

### Replace placeholder assets with real GLB files

Replace the files at the following paths with your production models while keeping file names the same:

```text
public/assets/avatars/avatar1.glb
public/assets/avatars/avatar2.glb
public/assets/avatars/avatar3.glb

public/assets/glasses/glasses1.glb
public/assets/glasses/glasses2.glb

public/assets/shirts/shirt1.glb
public/assets/shirts/shirt2.glb
public/assets/shirts/shirt3.glb
```

If your real models use different node names for hair/head/torso anchors, update the name matching logic in `src/components/AvatarModel.tsx`.
