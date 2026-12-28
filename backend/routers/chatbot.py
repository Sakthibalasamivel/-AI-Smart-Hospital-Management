from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from database import get_db

from models import ChatMessage

from schemas import ChatRequest

from auth import get_current_patient

from ai_chatbot import get_chatbot_response


router = APIRouter(

    prefix="/chatbot",

    tags=["AI Medical Chatbot"]

)


# Send Message

@router.post("/chat")


def chat(

    data: ChatRequest,

    current_patient=Depends(get_current_patient),

    db: Session = Depends(get_db)

):

    # patient_id = current_patient.patient_id
    patient_id = current_patient

    user_message = data.message.strip()

    if not user_message:

        return {
            "message": "Please enter a question"
        }

    # Get chatbot response

    bot_response = get_chatbot_response(
        user_message
    )

    # Save chat in database

    new_chat = ChatMessage(

        patient_id=patient_id,

        message=user_message,

        response=bot_response

    )

    db.add(new_chat)

    db.commit()

    db.refresh(new_chat)

    return {

        "chat_id": new_chat.chat_id,

        "message": user_message,

        "response": bot_response,

        "note": "Educational information only."

    }


# Chat History

@router.get("/history")


def chat_history(

    current_patient=Depends(get_current_patient),

    db: Session = Depends(get_db)

):

    patient_id = current_patient.patient_id

    chats = db.query(ChatMessage).filter(

        ChatMessage.patient_id == patient_id

    ).order_by(

        ChatMessage.chat_date.desc()

    ).all()

    return chats