# 🏠 House Price Prediction — AI/ML Final Project

## Project Overview
This project predicts **median house prices** in California using **Linear Regression**.  
No external dataset needed — built-in `California Housing Dataset` from scikit-learn is used.

---

## 📁 Files
| File | Description |
|------|-------------|
| `house_price_prediction.ipynb` | Main Jupyter Notebook (complete project) |
| `README.md` | This file |

---

## 🛠️ Tools & Libraries
- **Python 3**
- **Pandas** — Data loading and manipulation
- **NumPy** — Numerical operations
- **Matplotlib & Seaborn** — Visualizations
- **Scikit-learn** — ML model, preprocessing, metrics

---

## 📊 Dataset
- **Name:** California Housing Dataset
- **Source:** Built into `sklearn.datasets` (no download needed)
- **Size:** 20,640 samples × 8 features
- **Target:** Median House Value (in $100,000s)

### Features:
| Feature | Description |
|---------|-------------|
| MedInc | Median income in block group |
| HouseAge | Median house age |
| AveRooms | Average number of rooms |
| AveBedrms | Average number of bedrooms |
| Population | Block group population |
| AveOccup | Average occupancy |
| Latitude | Block group latitude |
| Longitude | Block group longitude |

---

## 🔄 Project Steps
1. **Import Libraries**
2. **Load Dataset** (from sklearn — no CSV needed!)
3. **EDA** — Distribution plots, Correlation Heatmap, Scatter plots
4. **Preprocessing** — Train/test split, Feature Scaling
5. **Model Training** — Linear Regression
6. **Evaluation** — MAE, MSE, RMSE, R² Score
7. **Visualization** — Actual vs Predicted, Residuals, Feature Importance
8. **Overfitting Check** — Train R² vs Test R²

---

## 🧭 Architecture Diagram (Mermaid)
```mermaid
flowchart TD
    A[Import Libraries] --> B[Load California Housing Dataset]
    B --> C[Create DataFrame]
    C --> D[EDA<br/>Distribution, Correlation, Scatter]
    D --> E[Feature/Target Split<br/>X and y]
    E --> F[Train Test Split<br/>80/20]
    F --> G[StandardScaler<br/>fit_transform train, transform test]
    G --> H[Linear Regression Training]
    H --> I[Predictions<br/>Train + Test]
    I --> J[Evaluation Metrics<br/>MAE, MSE, RMSE, R2]
    J --> K[Visual Diagnostics<br/>Actual vs Predicted, Residuals]
    K --> L[Feature Coefficient Importance]
    L --> M[Final Summary + Conclusion]
```

## 🧩 Component Diagram (Libraries & Responsibilities)
```mermaid
flowchart LR
    N[NumPy] --> NB[house_price_prediction.ipynb]
    P[Pandas] --> NB
    S[Seaborn] --> NB
    M[Matplotlib] --> NB
    K[Scikit-learn] --> NB

    NB --> D[Data Loading Layer<br/>fetch_california_housing]
    NB --> E[EDA Layer<br/>histogram, heatmap, scatter]
    NB --> PR[Preprocessing Layer<br/>train_test_split, StandardScaler]
    NB --> T[Training Layer<br/>LinearRegression]
    NB --> EV[Evaluation Layer<br/>MAE, MSE, RMSE, R2]
    NB --> V[Visualization Layer<br/>residuals + coefficient chart]
    NB --> O[Outputs<br/>metrics table, plots, conclusion]
```

---

## ▶️ How to Run
1. Install requirements:
   ```
   pip install scikit-learn pandas numpy matplotlib seaborn jupyter
   ```
2. Open the notebook:
   ```
   jupyter notebook house_price_prediction.ipynb
   ```
3. Run all cells: **Kernel → Restart & Run All**

---

## 📈 Expected Results
| Metric | Expected Value |
|--------|---------------|
| MAE | ~0.53 |
| RMSE | ~0.74 |
| R² Score | ~0.60 |

## 📉 Performance Mini-Diagram (Train vs Test)
```mermaid
flowchart LR
    A[Training Set Performance] --> B[R2: High]
    A --> C[RMSE: Lower]
    D[Test Set Performance] --> E[R2: ~0.60]
    D --> F[RMSE: ~0.74]
    B --> G[Generalization Check]
    C --> G
    E --> G
    F --> G
    G --> H[Interpretation: Reasonable fit with moderate prediction error]
```

### Train vs Test Metrics Snapshot
| Metric | Train | Test |
|--------|-------|------|
| R² Score | 0.6126 | 0.5758 |
| RMSE | 0.7197 | 0.7456 |
| Fit Quality | Better fit on seen data | Moderate generalization |

---

*AI/ML Course Final Project*
