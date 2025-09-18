# Test Structure

This directory contains three main categories of tests for sports performance evaluation:

## 1. Preliminary Tests (`/preliminary/`)
- Basic physical performance metrics
- Establishes baseline performance levels
- Includes:
  - Speed tests (e.g., 5x10m shuttle run)
  - Flexibility tests
  - Endurance tests
  - Strength tests
  - Battery tests

## 2. Medical Tests (`/medical/`)
- Basic health and medical evaluations
- Tracks athlete's health metrics
- Includes:
  - Height and weight measurements
  - BMI calculation
  - Medical history
  - Injury records
  - General health assessment

## 3. Final Tests (`/final/`)
- Sport-specific performance evaluations
- Categorized by sport types:
  - `/sprints/` - 100m, 200m, 400m, etc.
  - `/jumps/` - Long jump, high jump, triple jump
  - `/throws/` - Shot put, javelin, discus
  - `/swimming/` - Various swimming events

## Running Tests

To run preliminary tests:
```bash
npm test tests/preliminary/
```

To run medical tests:
```bash
npm test tests/medical/
```

To run final tests for a specific sport:
```bash
# Example: Running sprint tests
npm test tests/final/sprints/
```

## Test Sequence
1. Complete Preliminary Tests
2. Complete Medical Evaluation
3. Proceed to Final Sport-specific Tests
