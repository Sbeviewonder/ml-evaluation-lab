# Machine Learning Evaluation Lab

Four case studies on baselines, class-level errors, and what recorded test splits can establish.

| Case | Evidence |
| --- | --- |
| [Fashion-MNIST](reports/fashion.md) | Reproduce a nearest-centroid baseline and inspect its recurring confusions. |
| [Land use](reports/land-use.md) | Compare saved Keras and PyTorch evaluations on the same course split. |
| [Waste](reports/waste.md) | Reconcile the transfer-learning gain with changes in both classes. |
| [Match prediction](reports/match-prediction.md) | Compare a PyTorch classifier with the majority baseline and audit feature timing. |

```powershell
node review.mjs
py -m pip install -r requirements.txt
py fashion_baseline.py
```

The Node command checks recorded aggregate results offline. The Python baseline uses the official Fashion-MNIST dataset and downloads its checksum-verified files on first run. The other case studies summarize attributed IBM Skills Network coursework evidence. The original assignments and grading materials are outside this repository.

[Fashion-MNIST upstream license](assets/fashion-mnist-license.txt) · [Evaluation portfolio](https://sbeviewonder.github.io/projects.html#evaluation)
