import { useState, useEffect } from "react";

interface PasswordStrengthResult {
  strength: number;
  message: string;
  color: string;
}

export function usePasswordStrength(
  password: string | undefined
): PasswordStrengthResult {
  const [result, setResult] = useState<PasswordStrengthResult>({
    strength: 0,
    message: "",
    color: "bg-red-500",
  });

  useEffect(() => {
    if (!password) {
      setResult({
        strength: 0,
        message: "",
        color: "bg-red-500",
      });
      return;
    }

    // Calculate password strength
    let strength = 0;
    const feedback: string[] = [];

    // Length check
    if (password.length >= 8) {
      strength += 25;
    } else {
      feedback.push("at least 8 characters");
    }

    // Uppercase check
    if (/[A-Z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push("uppercase letter");
    }

    // Lowercase check
    if (/[a-z]/.test(password)) {
      strength += 25;
    } else {
      feedback.push("lowercase letter");
    }

    // Number/special char check
    if (/[0-9!@#$%^&*(),.?":{}|<>]/.test(password)) {
      strength += 25;
    } else {
      feedback.push("number or special character");
    }

    // Set message based on strength
    let message = "";
    let color = "bg-red-500";

    if (strength === 100) {
      message = "Strong password";
      color = "bg-green-500";
    } else if (strength >= 50) {
      message = "Moderate password";
      color = "bg-yellow-500";
    } else {
      message = `Weak password. Add ${feedback.join(", ")}`;
      color = "bg-red-500";
    }

    setResult({ strength, message, color });
  }, [password]);

  return result;
}
