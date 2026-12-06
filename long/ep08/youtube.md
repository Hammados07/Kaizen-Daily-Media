# Why 5 odd calls hide where 1 gets caught

**Title (under 60 characters):** Why 5 odd calls hide where 1 gets caught

**Description:**

A help desk takes thirty calls a day, about five minutes each. On Monday one call ran past 18 minutes, and the outlier check caught it at once. By Friday five calls had run that long, and the same check caught none of them. In six minutes you will see how extreme values hide from the most common outlier rule, and the simple fix that catches all five.

Try the free lab and add the monster calls yourself:
https://models.rimilab.com/#/models/outliers

Chapters
0:00 One caught, five hidden
0:21 The puzzle
0:43 Act 1: the textbook rule
1:58 Act 2: the fence moves
3:42 Act 3: build the fence from the middle
5:14 Try it in the lab
5:30 The answer
5:46 Try this today

The numbers come from the Rimi Lab outlier lab at its starting values: 30 ordinary calls, then monster calls of 1,100 seconds, 90 seconds longer each time you press the button. The 30 calls average 308 seconds with a standard deviation of 38, so the average ± 3 SD fence runs from 195 to 421 seconds. One monster call is caught, but the fence's far wall jumps to 774 seconds and the spread to 147. Two monsters: both caught, wall at 988. Three: two caught. Four: one caught, wall at 1,339. Five: none caught, wall at 1,498. The average climbs from 308 to 447 seconds and the spread from 38 to 350, while the median moves only from 309 to 315. The box rule (the middle half, 285 to 337.5 seconds, plus 1.5 box widths each side) puts the fence at 206 to 416 seconds and catches all five; the median ± 3 MAD rule (186 to 444) also catches all five. With eight monster calls the box rule catches eight and the average rule none.

Sources
- Rimi Lab Models lesson "Spotting outliers" and its lab model (average ± 3 SD, box rule at 1.5 IQR, median ± 3 × 1.4826 × MAD; masking). https://models.rimilab.com/#/models/outliers
- NIST Engineering Statistics Handbook, section 1.3.5.17 Detection of Outliers (masking and swamping; modified z-scores built on the median and MAD). https://itl.nist.gov/div898/handbook/eda/section3/eda35h.htm
- The box plot fences: John Tukey, Exploratory Data Analysis (1977), as described in the Rimi Lab lesson.

All Rimi Lab labs, free, no sign-up: https://rimilab.com
Music: an original score made in code for this episode. Voice: generated with Kokoro (open-source text to speech).

**Tags:** outliers, outlier detection, masking, z score, standard deviation, median, interquartile range, box plot, IQR rule, MAD, robust statistics, data cleaning, data science, statistics, machine learning, rimi lab

**Category:** Education
**Made for kids:** No
**Altered or synthetic content:** No (the voice is synthetic, but it does not depict a real person or event; YouTube's label is for realistic content)
**Thumbnail:** thumb.jpg
