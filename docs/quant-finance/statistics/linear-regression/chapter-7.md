---
title: "7. Statistical inference"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 7. Statistical inference

Under Gaussian errors, coefficient estimates and RSS are independent (Chapter 10). If $Z\sim N(0,1)$ and $U\sim\chi^2_\nu$ independently, then $Z/\sqrt{U/\nu}\sim t_\nu$. Therefore

$$\frac{\hat\beta_1-\beta_1}{s/\sqrt{S_{xx}}}\sim t_{n-2},\qquad \frac{\hat\beta_0-\beta_0}{s\sqrt{1/n+\bar X^2/S_{xx}}}\sim t_{n-2}.$$

A two-sided confidence interval is the estimate $\pm t_{1-\alpha/2,n-2}SE$.

To test $H_0:\beta_j=b$, compute the standardized statistic

$$t=(\hat\beta_j-b)/SE$$

The two-sided p-value is

$$2[1-F_{t_{n-2}}(|t|)]$$

For the error variance, the exact interval is

$$\left[\frac{RSS}{\chi^2_{1-\alpha/2,n-2}},\frac{RSS}{\chi^2_{\alpha/2,n-2}}\right].$$

<div class="lr-lab" data-lab="student"></div>

---

[← 6. Residuals and estimation of error variance](chapter-6.md) · [Series contents](index.md) · [8. Goodness of fit →](chapter-8.md)
