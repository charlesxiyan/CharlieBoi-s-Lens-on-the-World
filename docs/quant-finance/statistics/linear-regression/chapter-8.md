---
title: "8. Goodness of fit"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 8. Goodness of fit

Define $TSS=\sum(Y_i-\bar Y)^2$, $ESS=\sum(\hat Y_i-\bar Y)^2$, $RSS=\sum e_i^2$. Since $Y_i-\bar Y=(\hat Y_i-\bar Y)+e_i$ and $\sum e_i(\hat Y_i-\bar Y)=0$, expansion gives $TSS=ESS+RSS$. For $TSS>0$, $R^2=1-RSS/TSS=ESS/TSS$.

In simple regression with intercept, $\hat Y_i-\bar Y=\hat\beta_1x_i$, so $ESS=S_{xy}^2/S_{xx}$. Thus $R^2=S_{xy}^2/(S_{xx}S_{yy})=r^2$ and $\hat\beta_1=r s_Y/s_X$. Adjusted $R^2=1-[RSS/(n-p)]/[TSS/(n-1)]$, with $p$ counting the intercept. High in-sample fit does not establish causality or predictive performance.

<div class="lr-lab" data-lab="sums"></div>

<div class="lr-lab" data-lab="fit"></div>

---

[← 7. Statistical inference](chapter-7.md) · [Series contents](index.md) · [9. Confidence and prediction intervals →](chapter-9.md)
