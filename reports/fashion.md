# Fashion Image Classification

Computer vision · independent baseline and IBM coursework

The IBM exercise trained a PyTorch classifier. I added an independently runnable failure gallery using a nearest-centroid baseline so every displayed example can be traced to the official Fashion-MNIST test split.

## Worked example

**Test image**. The gallery shows official test image 26, labeled shirt by Fashion-MNIST.

**Model prediction**. The independent nearest-centroid baseline classified the image as coat, using squared distance to class-average image templates.

**Observed pattern**. Shirt → coat was the most frequent directional error, occurring 219 times. Inspect the image and compare it with the other five error types in the gallery.

## Independently run baseline

| Training images | Test images | Test accuracy |
| --- | --- | --- |
| 60,000 | 10,000 | 67.68% |

## Error patterns

The largest single pair was shirt classified as coat, 219 times. Pullover was classified as coat 209 times and as shirt 200 times. A nearest-centroid baseline compares an image with class-average templates. Its distance is a ranking signal, so the gallery uses observed counts rather than calibrated confidence.

[Interactive portfolio and source notes](https://sbeviewonder.github.io/case-studies/fashion.html)
