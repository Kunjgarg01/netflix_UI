import { useState } from "react";

export default function Login({ onGuest }) {
  return (
    <div className="login">
      <h1>Netflix UI</h1>

      <button onClick={onGuest}>Continue as Guest</button>
    </div>
  );
}