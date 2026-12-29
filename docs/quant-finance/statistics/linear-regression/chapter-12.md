---
title: "12. Formula cheat sheets"
---

<link rel="stylesheet" href="../series.css">
<script defer src="../series.js"></script>

[Linear Regression](index.md) · Part V — Reference

# 12. Formula cheat sheets

### Simple regression

| Quantity | Formula |
|---|---|
| Slope | $S_{xy}/S_{xx}$ |
| Intercept | $\bar Y-\hat\beta_1\bar X$ |
| Slope variance | $\sigma^2/S_{xx}$ |
| Intercept variance | $\sigma^2(1/n+\bar X^2/S_{xx})$ |
| Covariance | $-\sigma^2\bar X/S_{xx}$ |
| Residual covariance | $\sigma^2(\delta_{ij}-1/n-x_ix_j/S_{xx})$ |
| MLE variance | $RSS/n$ |
| Unbiased variance | $RSS/(n-2)$ |
| Gaussian RSS pivot | $RSS/\sigma^2\sim\chi^2_{n-2}$ |
| R-squared | $1-RSS/TSS=r^2$ |
| Mean leverage | $h_0=1/n+(X_0-\bar X)^2/S_{xx}$ |
| Mean interval | $\hat m_0\pm t^*s\sqrt{h_0}$ |
| Prediction interval | $\hat m_0\pm t^*s\sqrt{1+h_0}$ |

### Matrix regression

| Quantity | Formula |
|---|---|
| OLS | $(X^TX)^{-1}X^TY$ |
| Classical covariance | $\sigma^2(X^TX)^{-1}$ |
| Hat matrix | $H=X(X^TX)^{-1}X^T$ |
| Residual maker | $M=I-H$ |
| Residual covariance | $\sigma^2M$ |
| Degrees of freedom | $n-p$ |
| Unbiased variance | $RSS/(n-p)$ |
| Gaussian RSS pivot | $RSS/\sigma^2\sim\chi^2_{n-p}$ |
| Coefficient SE | $s\sqrt{[(X^TX)^{-1}]_{jj}}$ |
| Adjusted R² | $1-[RSS/(n-p)]/[TSS/(n-1)]$ |
| General covariance | $(X^TX)^{-1}X^T\Omega X(X^TX)^{-1}$ |
| GLS | $(X^T\Omega^{-1}X)^{-1}X^T\Omega^{-1}Y$ |
| Ridge | $(X^TX+\lambda I)^{-1}X^TY$ |

---

[← Proof questions](proofs.md) · [Series contents](index.md) · [Common pitfalls and mathematical corrections →](pitfalls.md)
