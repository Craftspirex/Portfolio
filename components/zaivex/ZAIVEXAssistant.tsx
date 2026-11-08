"use client";

import React, { useState } from "react";
import ZAIVEXLauncher from "@/src/components/zaivex/ZAIVEXLauncher";
import ZAIVEXChatWindow from "@/src/components/zaivex/ZAIVEXChatWindow";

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
