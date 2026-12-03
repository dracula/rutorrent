# What this theme does

Beyond the Dracula palette, the theme changes how ruTorrent is drawn and how it works from the keyboard.

## Keyboard control

The whole interface works without a mouse. Tab moves between the toolbar, the sidebar, the torrent list, the detail tabs, the status bar and the file list when the Files tab is open. Arrows move inside each of them, and Home and End jump to its ends. Each region keeps its position, so Tab returns to the row you left.

| Key                 | Action                                                       |
| ------------------- | ------------------------------------------------------------ |
| `Tab`               | Move between the regions                                     |
| `← ↑ → ↓`           | Move inside the region                                       |
| `Home`, `End`       | First or last item in the region                             |
| `Enter`             | Open or apply the focused item                               |
| `Space`             | Toggle the selection, or activate                            |
| `Ctrl-Enter`        | Context menu, or add a filter                                |
| `Menu`, `Shift-F10` | Context menu                                                 |
| `Shift-↑ ↓`         | Extend the selection                                         |
| `Shift-Enter`       | Select a range of filters                                    |
| `Escape`            | Close the menu and go back; in the list, clear the selection |
| `F1`                | All of the above, on screen                                  |

![The F1 help screen, listing the commands on the left and the navigation keys on the right](./screenshots/keyboard-help.png)

Five letters act on the selected torrents: `S` start, `P` pause, `T` stop, `U` reannounce, `R` force recheck. They do nothing while you type in a field or a dropdown, and a recheck of more than one torrent asks first.

Context menus take the arrows too: Right opens a submenu and Left closes it. Commands with a key show it on the right.

![The torrent context menu, each command with its key on the right](./screenshots/context-menu.png)

Left and Right scroll the torrent list by whole columns.

In the Files tab, Right opens the folder under the cursor and Left goes back out. Shift with the arrows selects a run of entries, and the context menu then sets the priority of all of them. Enter opens a folder, or the context menu of a file. Only a double click downloads a file.

Dialogs work from the keyboard too, the task window of Media Info, Spectrogram, Screenshots, Unpack and the torrent creator included. Arrows move between the controls, Tab stays inside a modal dialog, and closing a dialog returns the focus to what opened it. In a text field an arrow leaves the field only from the end of its text, and a dropdown keeps its value while the arrows pass over it.

## Vector icons

The theme ships no image files. Upstream draws its interface from GIF and PNG sprites that blur on a HiDPI screen. Every icon here is an inline SVG in the stylesheets, from [Phosphor Icons](https://phosphoricons.com) (Duotone, MIT), in palette colors: the toolbar, the sidebar, torrent states, files and folders, dialog headers, close buttons, the status bar and the phone's bar.

![The toolbar: actions on the left, search in the middle, the rest on the right](./screenshots/toolbar.png)

![The sidebar: views, states, labels, feeds and trackers, each row with its own icon and counts](./screenshots/sidebar.png)

The startup screen shows three dots that pulse in CSS. The activity indicator in the toolbar turns while ruTorrent waits for the server, and its tooltip says Waiting or Idle.

## Torrent states

Upstream has no icon for a stopped torrent and picks one by its progress. The theme adds a stopped icon in Comment.

Errors from a tracker announce show as warnings in Orange, and so do releases that the rutracker_check plugin reports as taken down. Every other error stays Red.

The quiet status icons are drawn in Comment, and in Purple on a selected row, so the selection does not hide them.

![Five rows, one per state: seeding, downloading, stopped, an rTorrent error in red and a tracker warning in orange](./screenshots/torrent-states.png)

![The torrent list, with progress bars, ratios and every column](./screenshots/torrent-list.png)

## Files colored by kind

The Files tab colors each entry by its kind. Folders are Orange and the parent folder is Comment. Files take their kind from the extension: archives Yellow, disc images Cyan, video Purple, audio Green, images Pink, documents Comment. Other files keep the plain file icon. Each kind has its own glyph as well, so the color is not the only cue.

Upstream draws file icons only in the tree view. The theme draws them in the flat view too.

![The Files tab as a tree: the parent folder, a nested folder and files colored by kind](./screenshots/files-tree.png)

![The same files as a flat list with full paths, one color per kind](./screenshots/files-list.png)

## One row height

Every list has 30px rows, and 26px with ruTorrent's compact mode on: the torrent list and its headings, the sidebar and its section headings, the detail tabs and the fields of the General tab. Table headings are as tall as the rows under them.

## Type

The interface is set in Inter at 14px. Upstream sets the page and every form control in 11px Tahoma. Hashes and paths are set in JetBrains Mono. Both fonts ship with the theme as `woff2` subsets with their OFL licenses, so nothing loads from a CDN.

## Notifications

Errors, warnings, successes and information notices each have their own tint and icon.

![Four notifications stacked: error, warning, success and information](./screenshots/notifications.png)

## On a phone

The theme also styles ruTorrent's mobile plugin, which needs ruTorrent 5.3.10 or newer: the list, the filters, the torrent screen, the settings and the bar along the bottom. The file list is colored by kind as on the desktop.

Dracula is the default. The plugin's Light setting gets Alucard, the light palette of the Dracula specification.

![The torrent list on a phone in Dracula](./screenshots/mobile-dracula.png)

![The same list in Alucard, the light palette](./screenshots/mobile-alucard.png)

![A torrent on a phone: progress, fields, and the bar switched to actions](./screenshots/mobile-torrent.png)

![The file list on a phone, colored by kind like the desktop's](./screenshots/mobile-files.png)

![The filter panel: states, labels and trackers with counts](./screenshots/mobile-filters.png)

![The phone's settings: rate limits, theme, accent and the server block](./screenshots/mobile-settings.png)

![Adding a torrent from a phone, by file or by URL](./screenshots/mobile-add.png)

![Quick search on a phone](./screenshots/mobile-search.png)

## Details

- Clicking the empty part of the torrent list clears the selection.
- Sizes and speeds align right in every table, and other columns align left with their headings.
- Status bar cells explain themselves on hover: disk space, CPU load, torrent counts, open connections and the listening port.
- The Add Torrent, bulk add, torrent creator and Rules Manager dialogs are wider than upstream's.
- Below 768px the toolbar folds into a panel, and below 992px the status bar cells shrink to their icons.
- The theme checks its stylesheets on load. When the browser serves one cached from another release, a notification names it.

![The status bar: disk, CPU, counts, rates with their limits, connections and the listening port](./screenshots/status-bar.png)

![The Settings dialog, General](./screenshots/settings.png)

![The Add Torrent dialog](./screenshots/add-torrent.png)

![The detail panel, General](./screenshots/detail-panel.png)

![The Trackers tab](./screenshots/trackers.png)

## Requirements

ruTorrent 5.0.0 or newer. The phone interface needs 5.3.10, the first release with the mobile plugin.

The theme is plain CSS and one script, with no dependencies and no settings. Every color comes from the Dracula palette.
