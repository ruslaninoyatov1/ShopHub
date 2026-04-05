from decimal import Decimal, InvalidOperation

from django.utils.html import format_html


def format_amount(value) -> str:
    try:
        amount = Decimal(value)
    except (InvalidOperation, TypeError, ValueError):
        return "0 so'm"

    formatted = f"{amount:,.2f}".replace(",", " ")
    if formatted.endswith(".00"):
        formatted = formatted[:-3]
    return f"{formatted} so'm"


def money(value):
    return format_html('<span class="admin-amount">{}</span>', format_amount(value))


def badge(label: str, tone: str = "neutral"):
    return format_html('<span class="admin-badge admin-badge--{}">{}</span>', tone, label)


def boolean_badge(value: bool, true_label: str = "Faol", false_label: str = "Nofaol"):
    return badge(true_label if value else false_label, "success" if value else "muted")


def image_preview(file_field, alt_text: str, width: int = 72, height: int = 72, empty_text: str = "Rasm yo'q"):
    if file_field and getattr(file_field, "url", None):
        return format_html(
            (
                '<div class="admin-preview" style="--preview-width:{}px; --preview-height:{}px;">'
                '<img src="{}" alt="{}" loading="lazy"></div>'
            ),
            width,
            height,
            file_field.url,
            alt_text,
        )
    return format_html('<span class="admin-empty-state">{}</span>', empty_text)
