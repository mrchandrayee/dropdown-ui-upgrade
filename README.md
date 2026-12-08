# Dropdown UI Upgrade

Responsive HTML/CSS/JavaScript recreation of the **DROPDOWN UI UPGRADE** shown in the supplied 10.8-second video.

## Video UI recreated

### Native Select Dropdown
- Labeled native HTML select control.
- Options: Select Menu, Home, About, Services and Contact.
- Initial selected value: Services.
- Native browser dropdown behavior with custom outline and arrow styling.

### Custom Select Dropdown
- Custom select trigger with leading menu icon and trailing chevron.
- Animated dropdown list.
- Four icon-labelled options: Home, About, Services and Contact.
- Selected item updates the leading icon and trigger label.
- Chevron rotates while the menu is open.
- Light hover/keyboard-highlight treatment and soft dropdown shadow.

## Functionality
- Both dropdowns work independently.
- Click to open and select an item.
- Click outside or press Escape to close.
- Keyboard support: Arrow Up/Down, Home, End, Enter, Space and Escape.
- ARIA listbox/option roles, expanded state and selected state.
- Responsive mobile and desktop layout.
- Reduced-motion preference supported.

## Run locally
No dependencies or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
dropdown-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity and limitations
The video shows the heading **DROPDOWN UI UPGRADE**, native and custom select examples, and the four custom menu items Home, About, Services and Contact. It shows a native selection set to Services, and the custom dropdown initially showing Select Menu before a later selection of About. The code panels are too small to reliably transcribe line by line. This project reconstructs the visible UI and interaction patterns; it is not a byte-for-byte extraction of the original source.
