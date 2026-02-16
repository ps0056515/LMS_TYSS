# Day 5: AI - Data - Machine Learning

## Lesson: ML Fundamentals

**Duration:** 55 min  
**Difficulty:** intermediate

---

**Description:**  
Introduction to ML: training vs inference, features, models, and evaluation with scikit-learn.

---

**Key points:**
- Distinguish training from inference
- Define features and labels
- Split train/test, avoid data leakage
- Use scikit-learn for classification/regression
- Evaluate with accuracy, precision, recall

---

**Summary:**  
ML learns patterns from data. Train on historical data; infer on new data. Avoid overfitting.

---

**Pitfalls to avoid:**
- Data leakage between train and test
- No test set
- Overfitting to training data

---

**Code example:**
```python
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)
model = LogisticRegression().fit(X_train, y_train)
score = model.score(X_test, y_test)
```

---

**Exercise:**  
Train a classification model on a dataset. Evaluate on a holdout set. Try different algorithms.

---

**Resources (optional):**
- https://scikit-learn.org/
- https://www.coursera.org/learn/machine-learning
