# glossary101

https://web.archive.org/web/20150630053825/http://www.opentle.org/ossglossary/index.php

คำชี้แจง: คำศัพท์และคำแปลที่ใช้ใน Glossary for Open Source Software นี้ ถือเป็นแนวทางนำร่องและอยู่ในระหว่างการร่วมพัฒนา เพื่อเป็นประโยชน์พื้นฐานสำหรับใช้ในงานแปลแอพพลิเคชันของโอเพนซอร์สซอฟต์แวร์ ยังไม่ถือว่าเป็นชุดคำศัพท์และคำแปลมาตรฐานที่สมบูรณ์ หากต้องการนำไปใช้งาน หรือเพื่อการเผยแพร่ ควรมีการพิจารณาและตรวจสอบความถูกต้องอีกครั้ง หากมีความผิดพลาดใดๆ จากการนำไปใช้งาน จะไม่ถือเป็นความรับผิดชอบของผู้จัดทำ

Glossary for Open Source Software is the Web site created by Open Source Project of National Electronics and Computer Technology Center, aimed at looking up words with their meanings and allowing people to enter the Web to translate computer terms in Open Source Software.

# จุดประสงค์
เพื่อเป็นข้อมูลอ้างอิงในการแปลโครงการโอเพนซอร์ต่าง ๆ

# หน้าค้นหา
| หน้า | เนื้อหา | ข้อมูล |
|---|---|---|
| [index.html](index.html) | อภิธานศัพท์โอเพนซอร์สซอฟต์แวร์ (Open Source Glossary) | `words.json` |
| [xfce.html](xfce.html) | คำแปลภาษาไทยของโปรแกรมใน Xfce ระบุชื่อโปรแกรมที่ใช้คำนั้น กรองตามโปรแกรมได้ | `xfce.json` |

หน้า Xfce เก็บคำค้นไว้ใน URL จึงแชร์ลิงก์ได้ เช่น `xfce.html#q=open&p=thunar`

ต้องเปิดผ่านเว็บเซิร์ฟเวอร์ (เช่น GitHub Pages หรือ `python -m http.server`) เพราะถ้าเปิดไฟล์ตรง ๆ เบราว์เซอร์จะไม่ยอมโหลดไฟล์ JSON

# ไฟล์ข้อมูล
| ไฟล์ | เนื้อหา | การเข้ารหัส |
|---|---|---|
| `words.json` | Open Source Glossary (5,671 คำ) | UTF-8 |
| `csv/words.csv` | `words.json` ในรูปแบบ CSV | UTF-8 (BOM) |
| `csv/os_glossary.csv` | Open Source Glossary จากเว็บต้นฉบับ (มีคำอธิบายบางคำ) | TIS-620 |
| `csv/oo_glossary.csv` | Open Office Glossary | TIS-620 |
| `csv/xfce_glossary.csv` | คำแปลภาษาไทยของ Xfce (8,438 รายการ) | UTF-8 (BOM) |
| `xfce.json` | `csv/xfce_glossary.csv` ในรูปแบบ JSON สำหรับหน้าค้นหา | UTF-8 |

ไฟล์ CSV ใช้หัวคอลัมน์ `Words`, `Approved Meaning`, `Proposed Meaning`, `Definition` ส่วน `csv/xfce_glossary.csv` มีเพิ่มอีก 3 คอลัมน์ คือ `Program` (โปรแกรมที่ใช้คำนั้น), `Category` (หมวดใน GitLab ของ Xfce ได้แก่ xfce, apps, panel-plugins, thunar-plugins) และ `License` (สัญญาอนุญาตของโปรแกรมนั้น เป็นรหัส SPDX) คอลัมน์ `Definition` ของ Xfce เก็บบริบทของคำ (msgctxt) ถ้ามี

## ข้อมูล Xfce
- ดึงจากไฟล์ `po/th.po` ของ 71 โปรแกรมใน [GitLab ของ Xfce](https://gitlab.xfce.org) เมื่อวันที่ 21 ธันวาคม 2026
- เอาเฉพาะข้อความที่แปลแล้วและไม่ใช่ fuzzy รวม 9,991 ข้อความ
- ข้อความที่คำอังกฤษและคำแปลไทยตรงกันจะรวมเป็นแถวเดียวและรวมชื่อโปรแกรมไว้ด้วยกัน ถ้าแต่ละโปรแกรมแปลต่างกันจะแยกเป็นคนละแถว
- ตัดเครื่องหมายปุ่มลัดออกแล้ว เช่น `_Open` → `Open` และ `เปิด(_O)` → `เปิด`
- คำแปลเป็นผลงานของผู้แปล Xfce และอยู่ภายใต้สัญญาอนุญาตของแต่ละโปรแกรม (ดูหัวข้อสัญญาอนุญาต)

# สัญญาอนุญาต

## Open Source Glossary และ Open Office Glossary
เว็บต้นฉบับ (opentle.org ของ NECTEC) ไม่ได้ระบุสัญญาอนุญาตไว้ ดูเงื่อนไขการใช้งานได้จากคำชี้แจงด้านบน

## คำแปลของ Xfce
ไฟล์ `th.po` ของ Xfce ส่วนใหญ่ระบุว่าใช้สัญญาอนุญาตเดียวกับโปรแกรมนั้น สัญญาอนุญาตในตารางนี้ดูจากไฟล์ `COPYING` ของแต่ละโปรแกรม (ตรวจเมื่อ 21 ธันวาคม 2026) ถ้าคำไหนมาจากหลายโปรแกรม คอลัมน์ `License` จะรวมสัญญาอนุญาตของทุกโปรแกรมนั้น

| สัญญาอนุญาต | จำนวน | โปรแกรม |
|---|---|---|
| [GPL-2.0-or-later](https://spdx.org/licenses/GPL-2.0-or-later.html) | 52 | catfish, exo, gigolo, mousepad, orage, parole, ristretto, thunar, thunar-media-tags-plugin, thunar-shares-plugin, thunar-vcs-plugin, thunar-volman, tumbler, xfburn, xfce4-appfinder, xfce4-battery-plugin, xfce4-calculator-plugin, xfce4-clipman-plugin, xfce4-cpufreq-plugin, xfce4-dict, xfce4-eyes-plugin, xfce4-indicator-plugin, xfce4-mailwatch-plugin, xfce4-mixer, xfce4-mount-plugin, xfce4-netload-plugin, xfce4-notes-plugin, xfce4-notifyd, xfce4-panel, xfce4-places-plugin, xfce4-power-manager, xfce4-pulseaudio-plugin, xfce4-sample-plugin, xfce4-screensaver, xfce4-screenshooter, xfce4-sensors-plugin, xfce4-session, xfce4-settings, xfce4-smartbookmark-plugin, xfce4-taskmanager, xfce4-terminal, xfce4-time-out-plugin, xfce4-timer-plugin, xfce4-verve-plugin, xfce4-weather-plugin, xfce4-whiskermenu-plugin, xfce4-xkb-plugin, xfconf, xfdashboard, xfdesktop, xfmpc, xfwm4 |
| [BSD-2-Clause](https://spdx.org/licenses/BSD-2-Clause.html) | 6 | xfce4-cpugraph-plugin, xfce4-diskperf-plugin, xfce4-fsguard-plugin, xfce4-stopwatch-plugin, xfce4-systemload-plugin, xfce4-wavelan-plugin |
| [GPL-3.0](https://spdx.org/licenses/GPL-3.0-only.html) | 5 | xfce4-generic-slider, xfce4-panel-profiles, xfce4-volumed-pulse, xfce4-windowck-plugin, xfwl4 |
| [LGPL-2.0](https://spdx.org/licenses/LGPL-2.0-only.html) | 4 | garcon, libxfce4ui, libxfce4util, thunar-archive-plugin |
| [LGPL-2.1](https://spdx.org/licenses/LGPL-2.1-only.html) | 2 | libxfce4windowing, xfce4-genmon-plugin |
| [GPL-3.0-or-later](https://spdx.org/licenses/GPL-3.0-or-later.html) | 1 | xfce4-docklike-plugin |
| [ISC](https://spdx.org/licenses/ISC.html) | 1 | xfce4-mpc-plugin |

หมายเหตุ:
- GPL-3.0, LGPL-2.0 และ LGPL-2.1 ในตารางนี้มาจากตัวไฟล์ `COPYING` ซึ่งไม่ได้บอกว่าใช้รุ่นนั้นอย่างเดียวหรือรุ่นนั้นขึ้นไป ถ้าต้องการรู้แน่ ให้ดูหัวไฟล์ซอร์สโค้ดของโปรแกรมนั้น
- garcon ใช้ LGPL กับซอร์สโค้ดและคำแปล ส่วน GFDL 1.1 ใช้กับเอกสารเท่านั้น
- xfce4-mpc-plugin ใช้สัญญาอนุญาตแบบ BSD ที่ทำตาม ISC

# ทรัพยากร
1. ข้อมูลนำมาจาก https://web.archive.org/web/20150630053825/http://www.opentle.org/ossglossary/index.php
2. คำแปลภาษาไทยของ Xfce จาก https://gitlab.xfce.org
3. [fuse.js](https://www.fusejs.io/)