import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

function assembleEmail() {
  const user = ["marlee", "delia"].join("");
  const domain = ["gmail", "com"].join(".");
  return user + "@" + domain;
}

function prefersNativeMail() {
  const ua = navigator.userAgent || "";
  const isAppleTouch = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;

  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || isAppleTouch;
}

function gmailComposeUrl(email) {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", email);
  return url.toString();
}

function MailLink({ className = "", children, onClick, ...props }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState("");
  const [nativeMail, setNativeMail] = useState(false);
  const [position, setPosition] = useState(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const copyTimerRef = useRef(0);
  const menuId = useId();

  useEffect(() => {
    setNativeMail(prefersNativeMail());
  }, []);

  function closeMenu() {
    window.clearTimeout(copyTimerRef.current);
    setOpen(false);
    setEmail("");
  }

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return undefined;
    }

    function placeMenu() {
      const trigger = triggerRef.current;
      const menu = menuRef.current;
      if (!trigger || !menu) return;

      const rect = trigger.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();
      const gap = 8;
      const margin = 12;
      let top = rect.bottom + gap;

      if (top + menuRect.height > window.innerHeight - margin) {
        top = Math.max(margin, rect.top - gap - menuRect.height);
      }

      let left = rect.left;
      if (left + menuRect.width > window.innerWidth - margin) {
        left = rect.right - menuRect.width;
      }
      left = Math.max(margin, Math.min(left, window.innerWidth - menuRect.width - margin));

      setPosition({ top, left });
    }

    placeMenu();
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);

    return () => {
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open, copied]);

  useEffect(() => {
    if (!open) return undefined;

    function onKey(event) {
      if (event.key === "Escape") closeMenu();
    }

    function onPointerDown(event) {
      if (triggerRef.current?.contains(event.target) || menuRef.current?.contains(event.target)) return;
      closeMenu();
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function handleClick() {
    if (open) {
      closeMenu();
      return;
    }

    setCopied(false);
    setEmail(assembleEmail());
    setOpen(true);
  }

  function openMail() {
    const address = email || assembleEmail();
    onClick?.();

    if (nativeMail) {
      window.location.href = `mailto:${address}`;
    } else {
      const opened = window.open(gmailComposeUrl(address), "_blank");
      if (opened) opened.opener = null;
    }

    closeMenu();
  }

  async function copyAddress() {
    const address = email || assembleEmail();

    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const field = document.createElement("textarea");
      field.value = address;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    setCopied(true);
    window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => {
      closeMenu();
      onClick?.();
    }, 900);
  }

  const primaryLabel = nativeMail ? "Open mail app" : "Open in Gmail";

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={`mail-link ${className}`.trim()}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? menuId : undefined}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
      {open
        ? createPortal(
            <div
              ref={menuRef}
              id={menuId}
              className="mail-chooser"
              role="dialog"
              aria-label="Email options"
              style={
                position
                  ? { top: `${position.top}px`, left: `${position.left}px` }
                  : { top: 0, left: 0, visibility: "hidden" }
              }
            >
              <p className="mail-chooser-address">{email}</p>
              <button type="button" className="mail-chooser-option" onClick={openMail}>
                {primaryLabel}
              </button>
              <button
                type="button"
                className={`mail-chooser-option${copied ? " is-copied" : ""}`}
                onClick={copyAddress}
              >
                {copied ? "Copied" : "Copy email address"}
              </button>
            </div>,
            document.body
          )
        : null}
    </>
  );
}

export default MailLink;
