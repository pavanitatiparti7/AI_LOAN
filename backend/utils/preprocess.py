def preprocess_input(data):
    # Example mapping
    income = int(data.get("income", 0))
    loan = int(data.get("loan", 0))

    return [income, loan]