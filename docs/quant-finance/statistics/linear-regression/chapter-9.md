---
title: "9. Confidence and prediction intervals"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 9. Confidence and prediction intervals

At a fixed new predictor $X_0$, estimate the mean by $\hat m_0=\bar Y+\hat\beta_1(X_0-\bar X)$. Its error is $\bar\varepsilon+(X_0-\bar X)\sum k_i\varepsilon_i$. The terms have zero covariance, giving variance $\sigma^2h_0$, where $h_0=1/n+(X_0-\bar X)^2/S_{xx}$. The exact Gaussian mean confidence interval is $\hat m_0\pm t_{1-\alpha/2,n-2}s\sqrt{h_0}$.

For a new independent observation $Y_0=m_0+\varepsilon_0$, prediction error $Y_0-\hat m_0=\varepsilon_0-(\hat m_0-m_0)$ has variance $\sigma^2(1+h_0)$. The prediction interval is $\hat m_0\pm t_{1-\alpha/2,n-2}s\sqrt{1+h_0}$. Both pivots are independent of the training RSS numerator before division. Prediction intervals are wider because they include new observation noise. The unconditional prediction-error distribution (conditional on design) does not imply $Y_0\mid\hat m_0\sim N(\hat m_0,\sigma^2(1+h_0))$: the covariance of prediction error with $\hat m_0$ is $-\sigma^2h_0$.

<div class="lr-lab" data-lab="interval"></div>

---

[← 8. Goodness of fit](chapter-8.md) · [Series contents](index.md) · [10. Matrix formulation →](chapter-10.md)
