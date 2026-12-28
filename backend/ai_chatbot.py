def get_chatbot_response(message):

    message = message.lower().strip()

    # Emergency keywords
    emergency_words = [
        "chest pain",
        "difficulty breathing",
        "cannot breathe",
        "unconscious",
        "severe bleeding"
    ]

    for word in emergency_words:

        if word in message:

            return (
                "This may be a medical emergency. "
                "Please contact your local emergency "
                "services or visit the nearest emergency "
                "department immediately."
            )

    # Predefined responses

    responses = {

        "fever":
        "Fever is an increase in body temperature. "
        "Please consult a healthcare professional "
        "if you are concerned.",

        "headache":
        "Headache can have different causes. "
        "A healthcare professional can help "
        "evaluate persistent or severe headaches.",

        "cough":
        "Cough can occur for several reasons. "
        "Consult a doctor if it persists or becomes severe.",

        "cold":
        "Common cold is generally associated with "
        "symptoms such as sneezing and a runny nose.",

        "diabetes":
        "Diabetes is a condition involving blood "
        "glucose regulation. Consult a doctor "
        "for testing and medical guidance.",

        "blood pressure":
        "Blood pressure measures the force of blood "
        "against artery walls. A healthcare professional "
        "can help interpret your readings.",

        "healthy food":
        "A balanced diet includes vegetables, fruits, "
        "whole grains and appropriate protein sources.",

        "exercise":
        "Regular physical activity can support "
        "general health and wellbeing."
    }

    for keyword, answer in responses.items():

        if keyword in message:

            return answer

    return (
        "Sorry, I don't have reliable information "
        "about this question. Please consult "
        "a qualified healthcare professional."
    )