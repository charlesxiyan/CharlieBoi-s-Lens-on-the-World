---
title: "8. Goodness of fit"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part I — Classical Linear Regression

# 8. Goodness of fit

## Decomposing variation

Measure total variation, explained variation and residual variation by the following sums of squares.

$$\begin{gathered}TSS=\sum(Y_i-\bar Y)^2\\ESS=\sum(\hat Y_i-\bar Y)^2\\RSS=\sum e_i^2\end{gathered}$$

For each observation, the centered response splits into two terms.

$$Y_i-\bar Y=(\hat Y_i-\bar Y)+e_i$$

When we square and **sum over observations**, the cross term vanishes by orthogonality.

$$\sum e_i(\hat Y_i-\bar Y)=0$$

This gives the decomposition

$$TSS=ESS+RSS$$

When $TSS>0$, the fraction explained by the fitted line is

$$R^2=1-RSS/TSS=ESS/TSS$$

## The connection to correlation

In simple regression with an intercept, $\hat Y_i-\bar Y=\hat\beta_1x_i$. Substituting the slope into the explained sum of squares gives $ESS=S_{xy}^2/S_{xx}$. Therefore

$$R^2=S_{xy}^2/(S_{xx}S_{yy})=r^2$$

The slope also satisfies $\hat\beta_1=r s_Y/s_X$.

## Adjusted fit

Counting the intercept in $p$, the adjusted coefficient of determination is

$$R^2=1-[RSS/(n-p)]/[TSS/(n-1)]$$

High in-sample fit does not establish causality or predictive performance.

<div class="lr-lab" data-lab="sums"></div>

<div class="lr-lab" data-lab="fit"></div>

---

[← 7. Statistical inference](chapter-7.md) · [Series contents](index.md) · [9. Confidence and prediction intervals →](chapter-9.md)
