# swcad-product

Product and delivery symbols for [swcad](https://github.com/megashrieks/swcad): work items, people
and permissions, signals, product features and the development loop.

Each one is an icon with a label, a subtitle and a connectable ring around it. There is no drawn
body, so a diagram made of these reads as a set of marks rather than a set of boxes — put a
`base/box` or a `flow/lane` behind them if you want a container.

Companion to [swcad-software](https://github.com/megashrieks/swcad-software), which covers
infrastructure.

## Example

<img src="docs/example.png" width="900">

## Components

<img src="docs/components.png" width="900">

| Reference | Name | Kind | What it is |
|---|---|---|---|
| `product/ticket` | Ticket | node | A unit of tracked work — an issue, a story, a case. |
| `product/board` | Board | node | A kanban or scrum board: work in columns. |
| `product/sprint` | Sprint | node | A time-boxed iteration with a goal. |
| `product/backlog` | Backlog | node | Work that is ordered but not yet started. |
| `product/epic` | Epic | node | A large piece of work made of smaller ones. |
| `product/template` | Template | node | A pre-filled shape a new item is created from. |
| `product/form` | Form | node | A structured set of fields someone fills in. |
| `product/field` | Field | node | One typed value on an item — a column, a property. |
| `product/workflow` | Workflow | node | The states an item moves through and what may follow what. |
| `product/link` | Link | node | A relationship between two items — blocks, duplicates, relates to. |
| `product/comment` | Comment | node | A message left on an item. |
| `product/mention` | Mention | node | Naming a person or team so they are notified. |
| `product/attachment` | Attachment | node | A file carried alongside an item. |
| `product/tag` | Tag | node | A free label used to group items across projects. |
| `product/org` | Organisation | node | A company or tenant — the top of the ownership tree. |
| `product/team` | Team | node | A group of people who own work together. |
| `product/role` | Role | node | What a person is allowed to do. |
| `product/key` | Key | node | A credential: an API key, a token, a secret. |
| `product/lock` | Lock | node | Something restricted, private or held. |
| `product/shield` | Shield | node | A guarantee — a policy, a check, a protected resource. |
| `product/bell` | Notification | node | Something pushed to a person when it happens. |
| `product/inbox` | Inbox | node | Where incoming items wait to be dealt with. |
| `product/filter` | Filter | node | A saved narrowing of a list — a query, a view. |
| `product/search` | Search | node | Finding items by what is in them. |
| `product/calendar` | Calendar | node | A date, a schedule, a recurring event. |
| `product/timer` | Timer | node | A deadline, an SLA, or time spent. |
| `product/retry` | Retry | node | Doing it again after a failure. |
| `product/check` | Success | node | A step that passed, or a state that is satisfied. |
| `product/warning` | Warning | node | A state that needs attention but is not fatal. |
| `product/alert` | Alert | node | Something is wrong now and somebody is being paged. |
| `product/info` | Info | node | An explanation attached to something else. |
| `product/agent` | Agent | node | An automated actor — a bot, an assistant, an LLM agent. |
| `product/chat` | Chat | node | A conversation between people or with an agent. |
| `product/plugin` | Plugin | node | An extension point, or something plugged into one. |
| `product/marketplace` | Marketplace | node | Where extensions are listed and installed from. |
| `product/chart` | Chart | node | A reported measure — a dashboard, a report. |
| `product/burndown` | Burndown | node | Remaining work over time. |
| `product/upload` | Upload | node | Bringing data in — an import, a file drop. |
| `product/image` | Image | node | A picture, a screenshot, a rendered asset. |
| `product/git-branch` | Branch | node | A line of development. |
| `product/pull-request` | Pull request | node | A proposed change under review. |
| `product/commit` | Commit | node | One recorded change. |
| `product/terminal` | Terminal | node | A command line, a script, a CLI. |
| `product/gear` | Settings | node | Configuration — how something is set up. |
| `product/feature-flag` | Feature flag | node | A switch that turns behaviour on for some people. |

## Installing it

swcad reads libraries from three places: the ones that ship with the app, the ones you have
installed, and a `libs/` folder inside a project. This one is installed.

Open the **Libraries & plugins** tab in the left rail, paste the repository URL into the box at
the top and press **Install**:

```
https://github.com/megashrieks/swcad-product
```

swcad clones it into `~/swcad_libraries/`, checks that a `library.json` sits at the root and
reloads the palette. **Update** pulls the latest commit; **Remove** moves the folder to the
trash. Installed libraries are read-only in the editor, because an edit in place would make the
next update refuse to fast-forward — copy the folder into your project's `libs/` if you want to
change something.

## Licence

MIT, see [LICENSE](LICENSE). The glyphs are drawn by swcad's bundled `base` library,
which carries the Lucide/Feather notice.
