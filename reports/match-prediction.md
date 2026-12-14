# League of Legends Match Prediction

Predictive machine learning · IBM AI Engineering coursework

Built a PyTorch logistic classifier with an 800/200 train/test split. The experiment asks how much predictive signal the supplied match statistics contain.

## Worked example

**Available inputs**. Course rows include accumulated kills, deaths, gold, and damage. The saved dataset lacks a timestamp that establishes when those values would have been available to a live predictor.

**Baseline and model**. Always predict win: 105 correct out of 200. Initial model: 99 correct, including 36 losses and 63 wins.

**What the result means**. The supplied model and split did not establish a useful prediction advantage. An early-match version would define a decision timestamp and exclude statistics from later in the match.

## Evaluation and baseline

| Approach | Accuracy | ROC-AUC |
| --- | --- | --- |
| Always predict win, using recorded test class counts | 52.50% | 0.5000 for a constant score |
| Initial model | 49.50% from the recorded class counts | 0.4906 (saved coursework result) |
| L2 variant | 49.50% | Not reported for this comparison |

## Feature timing audit

The inputs are kills, deaths, assists, gold earned, creep score, wards placed, wards killed, and damage dealt. Each is accumulated during a match. The recorded dataset snapshot did not establish an observation timestamp. A usable early-match predictor would define a timestamp, retain only statistics observed by then, and validate on later matches.

## Confusion matrix

The initial classifier predicted 36 of 95 losses and 63 of 105 wins correctly. It missed the always-win baseline on this test split.

## Evidence

Saved IBM Skills Network notebook, cells 5, 9, 11, and 13 using zero-based indices. Baseline accuracy is calculated from the saved test supports.

[Interactive portfolio and source notes](https://sbeviewonder.github.io/case-studies/match-prediction.html)
