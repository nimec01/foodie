# @nimec/nuxt-app

## 0.0.38

### Patch Changes

- cd74c6d: Add missing library to Docker image to fix build
- @nimec/hono-api@0.0.38

## 0.0.37

### Patch Changes

- 69d998a: Build the frontend image on Alpine so sharp ships the linuxmusl binary required by the Alpine runtime
- Updated dependencies [becef22]
  - @nimec/hono-api@0.0.37

## 0.0.36

### Patch Changes

- Updated dependencies [20d6973]
  - @nimec/hono-api@0.0.36

## 0.0.35

### Patch Changes

- Updated dependencies [bc5b4a5]
  - @nimec/hono-api@0.0.35

## 0.0.34

### Patch Changes

- 1053b16: Fix docker build under Node v26
- Updated dependencies [1053b16]
  - @nimec/hono-api@0.0.34

## 0.0.33

### Patch Changes

- f584176: Upgrade dependencies
- Updated dependencies [f584176]
  - @nimec/hono-api@0.0.33

## 0.0.32

### Patch Changes

- Updated dependencies [ac10678]
- Updated dependencies [a060ec0]
- Updated dependencies [29b16c5]
  - @nimec/hono-api@0.0.32

## 0.0.31

### Patch Changes

- a01a267: Use parseResposne from hono instead of manual parsing
- 649daa2: Save dish list filters across session
- 7eda7c1: Add gray-scale to serve events in future
- 8f92f2c: Add more info tags to dish details component
- Updated dependencies [173b11c]
- Updated dependencies [0de2903]
  - @nimec/hono-api@0.0.31

## 0.0.30

### Patch Changes

- 5d1673d: Fix pnpm lockfile errors in Docker builds
- Updated dependencies [5d1673d]
  - @nimec/hono-api@0.0.30

## 0.0.29

### Patch Changes

- f63b112: Manually declare TipTap nodes and fix heading not working
- 0cb4139: Change button color of theme switch
- 38c00fa: Refactor main layout
- b1fa08e: Update dish list and details layout and styling
- f49bd8d: Paginate serve events and remove serve events from details page
- d432279: Refactor editor styling
- Updated dependencies [4b21abb]
- Updated dependencies [bbee04d]
- Updated dependencies [f49bd8d]
  - @nimec/hono-api@0.0.29

## 0.0.28

### Patch Changes

- Update tags in new Docker workflow
- Updated dependencies
  - @nimec/hono-api@0.0.28

## 0.0.27

### Patch Changes

- 4bed3dd: Another try to fix Docker build workflow v2
- Updated dependencies [4bed3dd]
  - @nimec/hono-api@0.0.27

## 0.0.26

### Patch Changes

- Another try to fix the Docker build workflow
- Updated dependencies
  - @nimec/hono-api@0.0.26

## 0.0.25

### Patch Changes

- Fix Docker build workflow
- Updated dependencies
  - @nimec/hono-api@0.0.25

## 0.0.24

### Patch Changes

- 116a736: add more form descriptions
- ebdf4ff: Fix: unchecking "Nach Erstellung schließen" in add history dialog no longer resets the selected date
- e244033: use daisyui native select
- ed83569: replace Lexical with Tiptap rich text editor
- 899654d: Replace custom Docker build workflow with Docker-maintained reusable workflow
- 1f3010d: Make previous page links not take full width
- Updated dependencies [899654d]
- Updated dependencies [26b6e33]
  - @nimec/hono-api@0.0.24

## 0.0.23

### Patch Changes

- 1cb11e8: Add option to not recommend dish variant for serving
- 7798fa3: fix list creation in editor
- Updated dependencies [1cb11e8]
  - @nimec/hono-api@0.0.15

## 0.0.22

### Patch Changes

- e9d2b45: add option to sort dishes by name and last served date
- 573b545: fix theme toggle switching between system and dark theme
- Updated dependencies [e9d2b45]
  - @nimec/hono-api@0.0.14

## 0.0.21

### Patch Changes

- 7512283: fix calendar styling
- 86ba7dc: remove sentry debug logging

## 0.0.20

### Patch Changes

- 6aa9447: revert sourcemap upload changes
- Updated dependencies [6aa9447]
  - @nimec/hono-api@0.0.13

## 0.0.19

### Patch Changes

- b485b5c: add metadata to sentry logging
- Updated dependencies [ae83138]
  - @nimec/hono-api@0.0.12

## 0.0.18

### Patch Changes

- 419f465: update sentry config

## 0.0.17

### Patch Changes

- d6fe31d: add more sentry logging

## 0.0.16

### Patch Changes

- 6b3a7c4: bump version
- Updated dependencies [6b3a7c4]
  - @nimec/hono-api@0.0.11

## 0.0.15

### Patch Changes

- ca3f369: add sentry debug page
- Updated dependencies [8d5567c]
  - @nimec/hono-api@0.0.10

## 0.0.14

### Patch Changes

- Updated dependencies [eba8eb1]
  - @nimec/hono-api@0.0.9

## 0.0.13

### Patch Changes

- ec2d16f: use content text colors for push notifications
- 9267f29: save selected theme
- 86f7eea: dont make text overflow in combo and select box
- bcc4301: indicate whether recipe actually exists
- a3b6ee8: consolidate navigation link text color
- 517dbec: upgrade dependencies
- cb3889d: add footer
- Updated dependencies [517dbec]
  - @nimec/hono-api@0.0.8

## 0.0.12

### Patch Changes

- c8c4526: fix data revalidation after key removal
- e64d4d1: fix weeks not starting on monday
- 46cbb1c: trim overlong titles and descriptions
- 18b8915: visual overhaul
- Updated dependencies [d6b4d89]
  - @nimec/hono-api@0.0.7

## 0.0.11

### Patch Changes

- 60b5109: fix wrong heading for dish variante update modal
- 43e617e: use inter font and split css files
- 561d6de: add collapsed menu (button) component
- ddadf07: collapse buttons into menu at dish details page
- 129422f: add previous page nav buttons
- Updated dependencies [41b0efa]
- Updated dependencies [19c300f]
- Updated dependencies [b5e7c15]
- Updated dependencies [2101355]
- Updated dependencies [8f142e6]
  - @nimec/hono-api@0.0.6

## 0.0.10

### Patch Changes

- f4457ee: dont use process from node:process

## 0.0.9

### Patch Changes

- 3fdbd89: add option to update dish variant
- 154ef92: fix lexical version mismatch
- 3e4af5e: Add option to update dish

## 0.0.8

### Patch Changes

- 93a36c3: add recipes
- 00992b9: add option of make add serve event modal close after submitting
- bdc626c: fix z-index of select and combobox component
- 87bd112: update favicon
- Updated dependencies [93a36c3]
  - @nimec/hono-api@0.0.5

## 0.0.7

### Patch Changes

- 810658f: fix calendar navigation not working
- 9b18d13: fix hydration error regarding loading indicators
- 8983186: dont fetch data on server
- dc69660: show events for all shown weeks in calendar
- 49258f9: reduce default loading indicator delay

## 0.0.6

### Patch Changes

- cc28e3c: fix dockerfile

## 0.0.5

### Patch Changes

- 35fb172: fix incorrect date to string convertion
- 35fb172: better mobile navigation and fix unsafe variable access
- Updated dependencies [35fb172]
  - @nimec/hono-api@0.0.4

## 0.0.4

### Patch Changes

- acf5353: loading indicators, empty combobox label, updated landingpage

## 0.0.3

### Patch Changes

- b5c4611: add sentry error tracking
- Updated dependencies [b5c4611]
  - @nimec/hono-api@0.0.3

## 0.0.2

### Patch Changes

- 852afff: fix event creation and use env vars
- Updated dependencies [cd57b20]
  - @nimec/hono-api@0.0.2

## 0.0.1

### Patch Changes

- de0ea94: initial release
- Updated dependencies [de0ea94]
  - @nimec/hono-api@0.0.1
