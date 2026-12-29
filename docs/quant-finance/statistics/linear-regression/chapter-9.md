---
title: "9. Confidence and prediction intervals"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 9. Confidence and prediction intervals

## Estimating the mean response

At a fixed predictor value $X_0$, the fitted mean is

$$\hat m_0=\bar Y+\hat\beta_1(X_0-\bar X)$$

Its estimation error is

$$\bar\varepsilon+(X_0-\bar X)\sum k_i\varepsilon_i$$

The two terms have zero covariance, so the variance is $\sigma^2h_0$ with

$$h_0=1/n+(X_0-\bar X)^2/S_{xx}$$

Under Gaussian errors, the exact confidence interval for the mean is

$$\hat m_0\pm t_{1-\alpha/2,n-2}s\sqrt{h_0}$$

## Predicting one new observation

An independent observation $Y_0=m_0+\varepsilon_0$ brings a new source of noise. Its prediction error is

$$Y_0-\hat m_0=\varepsilon_0-(\hat m_0-m_0)$$

The additional noise raises the variance to $\sigma^2(1+h_0)$. The prediction interval is therefore wider.

$$\hat m_0\pm t_{1-\alpha/2,n-2}s\sqrt{1+h_0}$$

Under Gaussian errors, the numerator of each pivot is independent of the training RSS before division.

## What the interval conditions on

The prediction-error distribution conditional on the design does **not** imply the following conditional law for the new observation.

$$Y_0\mid\hat m_0\sim N(\hat m_0,\sigma^2(1+h_0))$$

The prediction error and $\hat m_0$ have covariance $-\sigma^2h_0$, so conditioning on the fitted value changes the distribution.

<div class="lr-lab" data-lab="interval"></div>

---

[← 8. Goodness of fit](chapter-8.md) · [Series contents](index.md) · [10. Matrix formulation →](chapter-10.md)
