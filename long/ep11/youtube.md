# Each asks one question. 20 of them fix 91%

**Title (under 60 characters):** Each asks one question. 20 of them fix 91%

**Description:**

A machine has to draw one line through sixty dots. Its helpers are almost useless: each one may ask a single yes or no question. Twenty of them, working as a crowd, do no better than one. The same twenty, working as a relay, remove 91% of the mistake, and nineteen of them never see a real answer. In six and a half minutes you will see how gradient boosting works, why trusting each helper less gives a better line, and you can run it yourself in a free lab.

Try the free lab and move the sliders yourself:
https://models.rimilab.com/#/models/gradient-boosting

Chapters
0:00 Sixty dots in the dark
0:16 The puzzle
0:40 Act 1: ask a crowd
2:00 Act 2: study the mistakes
3:54 Act 3: the test it never saw
5:30 Try it in the lab
5:55 The answer
6:14 Try this today

The numbers come from the Rimi Lab boosting lab and its model, with the lab's starting values: 60 dots, messiness 0.25, helpers that may ask one question. The miss is the average of the squared gaps. A flat line at the average height misses by 0.807. One helper at full trust brings it to 0.343, and twenty helpers that all study the same dots find the same question, so their average is still 0.343. As a relay at trust 0.5, each helper studying only the leftovers: 1 helper 0.459, 2 helpers 0.369, 3 helpers 0.322, 5 helpers 0.233, 20 helpers 0.072 (91% removed). At full trust: 0.059 after 20 helpers and 0.037 after 80. The true curve misses the same 60 dots by 0.074. On 1,000 new dots from the same curve, after 80 helpers, full trust misses by 0.096 and trust 0.3 by 0.078 (full trust misses 22% more); the true curve misses them by 0.063. At trust 0.1 the miss is still 0.306 after 20 helpers.

Sources
- Rimi Lab Models lesson "Gradient boosting" and its boosting lab model (start flat at the average; fit a one-question tree to the leftover misses; add a fraction of it set by the learning rate; repeat). https://models.rimilab.com/#/models/gradient-boosting
- "Greedy function approximation: A gradient boosting machine", The Annals of Statistics 29(5), 1189-1232 (2001), which set out boosting as steps of steepest descent. https://doi.org/10.1214/aos/1013203451

All Rimi Lab labs, free, no sign-up: https://rimilab.com
Music: an original score made in code for this episode. Voice: generated with Kokoro (open-source text to speech).

**Tags:** gradient boosting, boosting explained, machine learning, learning rate, decision tree, decision stump, residuals, overfitting, xgboost, ensemble learning, machine learning explained, data science, ai explained, models, rimi lab

**Category:** Education
**Made for kids:** No
**Altered or synthetic content:** No (the voice is synthetic, but it does not depict a real person or event; YouTube's label is for realistic content)
**Thumbnail:** thumb.jpg
