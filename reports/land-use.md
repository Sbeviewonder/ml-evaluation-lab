# Land Use Classification

Computer vision · IBM AI Engineering coursework

Compared Keras and PyTorch convolutional and Vision Transformer hybrids on the recorded 6,000-image evaluation, split evenly between agricultural and non-agricultural examples.

## Worked example

**Evaluation input**. The course held-out split contains 3,000 agricultural and 3,000 non-agricultural images.

**Model behavior**. Keras labeled approximately 22 agricultural images as non-agricultural. The PyTorch hybrid made approximately 3 misses in that direction, based on the rounded recalls.

**What to inspect**. Compare the models on agricultural recall and the reverse error. Use a geography-held-out test to check whether the difference persists on unfamiliar locations.

## Recorded evaluation

| Model | Accuracy | ROC-AUC | Agricultural recall |
| --- | --- | --- | --- |
| Keras hybrid | 99.58% | 0.9998 | 99.27% |
| PyTorch hybrid | 99.90% | 1.0000 (reported precision) | 99.90% |

## Where they erred

The saved class recalls correspond to approximately 22 agricultural misses and 3 non-agricultural misses for Keras, and 3 misses in each class for PyTorch. Based on rounded class metrics and class support.

## What the result establishes

The notebook reports both models against the coursework evaluation. For use on unfamiliar imagery, the next validation would hold out entire geographic regions or capture periods and inspect failures visually.

## Evidence

Saved integration notebook, evaluation cells 56, 60, and 67 using zero-based indices. Original coursework and dataset are attributed to IBM Skills Network. The public case study summarizes the recorded outputs.

[Interactive portfolio and source notes](https://sbeviewonder.github.io/case-studies/land-use.html)
