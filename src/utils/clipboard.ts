export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below if Clipboard API is blocked
    }
  }

  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const doc = document as Document & { execCommand?: (cmd: string) => boolean };
    const ok = Boolean(doc.execCommand?.('copy'));
    document.body.removeChild(temp);
    return ok;
  } catch {
    return false;
  }
}
