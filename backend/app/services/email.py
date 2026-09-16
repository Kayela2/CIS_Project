"""Envoi d'emails transactionnels (SMTP). Volontairement minimal : le choix
d'un fournisseur transactionnel (Brevo, SendGrid...) sera fait avec le CIS
selon le budget — cette fonction est le seul point à changer le jour venu."""

import logging
import smtplib
from email.message import EmailMessage

from app.core.config import settings
from app.models.contact import DemandeContact
from app.models.newsletter import NewsletterSubscriber

logger = logging.getLogger(__name__)


def _envoyer(destinataire: str, sujet: str, corps: str) -> None:
    if not settings.SMTP_HOST:
        logger.info("SMTP non configuré — email non envoyé (%s): %s", sujet, destinataire)
        return

    message = EmailMessage()
    message["From"] = settings.SMTP_USER
    message["To"] = destinataire
    message["Subject"] = sujet
    message.set_content(corps)

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as smtp:
        smtp.starttls()
        smtp.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        smtp.send_message(message)


def envoyer_email_contact(demande: DemandeContact) -> None:
    corps = (
        f"Nouvelle demande de contact ({demande.objet})\n\n"
        f"De : {demande.nom_complet} <{demande.email}>\n"
        f"Organisation : {demande.organisation or '-'}\n\n"
        f"{demande.message}"
    )
    _envoyer(settings.CONTACT_RECIPIENT_EMAIL, f"[Site CIS] {demande.objet}", corps)


def envoyer_email_confirmation_newsletter(subscriber: NewsletterSubscriber) -> None:
    lien = f"{settings.FRONTEND_URL}/newsletter/confirmer?token={subscriber.token_confirmation}"
    corps = f"Merci de confirmer votre inscription à la lettre d'information du CIS :\n{lien}"
    _envoyer(subscriber.email, "Confirmez votre inscription — CIS", corps)
