import smtplib
from email.mime.text import MIMEText

def send_email(to_email: str, message: str):
    try:
        sender_email = "anesh7567@gmail.com"
        sender_password = "bzme mdso wiij qxqs"

        msg = MIMEText(message)
        msg['Subject'] = "Password Reset OTP"
        msg['From'] = sender_email
        msg['To'] = to_email

        server = smtplib.SMTP("smtp.gmail.com", 587)
        server.starttls()
        server.login(sender_email, sender_password)
        server.sendmail(sender_email, to_email, msg.as_string())
        server.quit()
    except Exception as e:
        print("Failed to send email:", e)

