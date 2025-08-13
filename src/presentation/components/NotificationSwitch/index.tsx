import { useState } from "react";
import { Bell, BellOff } from "lucide-react";
import { Switch } from "@heroui/switch";

export default function NotificationSwitch() {
  const [isNotified, setIsNotified] = useState(true);

  return (
    <div className="flex items-center space-x-3">
      <button className="flex items-center space-x-2 cursor-pointer" onClick={() => setIsNotified(!isNotified)}>
        {isNotified ? <Bell className="w-5 h-5 text-blue-500" /> : <BellOff className="w-5 h-5 text-gray-500" />}
        <span>{isNotified ? "Notifier" : "Ne pas notifier"}</span>
      </button>
      <Switch checked={isNotified} onChange={(e) => setIsNotified(e.target.checked)} />
    </div>
  );
}
