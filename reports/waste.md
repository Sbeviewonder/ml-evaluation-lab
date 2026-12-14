# Waste Image Classification

Transfer learning · IBM AI Engineering coursework

Compared fixed VGG16 features with fine-tuning on a balanced group of 100 held-out images from the course dataset.

## Worked example

**Evaluation input**. The common test split contains 50 organic and 50 recyclable images.

**What fine-tuning changed**. Correct recyclable predictions increased from 35 to 40 out of 50. Correct organic predictions fell from 44 to 43 out of 50.

**What to inspect**. Overall correct predictions rose from 79 to 83 out of 100. The class-level results tell you where the improvement came from.

## Recorded evaluation

| Model | Accuracy | Organic recall | Recyclable recall |
| --- | --- | --- | --- |
| Frozen feature extractor | 79% | 88% | 70% |
| Fine-tuned model | 83% | 86% | 80% |

## Tradeoff

Fine-tuning improved recyclable recall by 10 percentage points while organic recall fell by 2. The overall comparison uses the same 50 organic and 50 recyclable test images.

## Follow-up experiment

Document the prediction policy for ambiguous materials and check performance on newly photographed objects under different lighting. The course notebook records the model comparison and classification reports.

## Evidence

Saved IBM Skills Network notebook, cell 53 using a zero-based index. This is a course test-set result.

[Interactive portfolio and source notes](https://sbeviewonder.github.io/case-studies/waste.html)
