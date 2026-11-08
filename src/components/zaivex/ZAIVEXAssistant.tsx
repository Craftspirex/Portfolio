"use client";

import React, { useState } from "react";
import ZAIVEXLauncher from "./ZAIVEXLauncher";
import ZAIVEXChatWindow from "./ZAIVEXChatWindow";

export default function ZAIVEXAssistant() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ZAIVEXLauncher
        isOpen={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        hasUnread={false}
      />
      <ZAIVEXChatWindow isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
