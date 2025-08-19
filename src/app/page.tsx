 'use client';
  import Image from "next/image";
  import PushButton from "../../components/PushButton";
  import { useEffect } from "react";
import { handlePushSubscribe } from "../../lib/pushNotification";

  export default function Home() {
    useEffect(() => {
handlePushSubscribe(
)
    }, []);
    return (
      <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
         
      </div>
    );
  }
