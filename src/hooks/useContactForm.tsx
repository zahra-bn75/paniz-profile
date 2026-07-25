import React, { useState } from "react";

type FormData = {
  [key: string]: string;
};

type ErrorsData = {
  [key: string]: string;
};

const useContactForm = ()=> {
  const [formData, setFormData] = useState<FormData>({email:"", message:""});
  const [errors, setErrors] = useState<ErrorsData>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "email":
        if (value.trim() === "") {
          return "Email is required";
        } else if (!emailRegex.test(value)) {
          return "Invalid email address.";
        }
        return "";

      case "message":
        if (value.trim() === "") {
          return "Message is required.";
        } else if (value.length < 10) {
          return "Message must be at least 10 characters long";
        } else if (value.length > 500) {
          return "Message must not exceed 500 characters";
        }
        return "";
      default:
        return "";
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value,
    };

    const error = validateField(e.target.name, newFormData[e.target.name]);
    setFormData(newFormData);

    setErrors((prev: ErrorsData) => {
      const newErrors = { ...prev };

      if (error) {
        newErrors[e.target.name] = error;
      } else {
        delete newErrors[e.target.name];
      }

      return newErrors;
    });
  };

  const reset = () => {
    setErrors({});
    setFormData({
      email:"",
      message:""
    });
    setIsSubmitted(false);
  };

  const validateForm = (data: FormData) => {
    const newErrors: ErrorsData = {};
    Object.entries(data).forEach(([key, value]) => {
      const error = validateField(key, value);

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitted(true);

    const isValid = validateForm(formData)

    if (isValid) {
      setTimeout(() => {
        alert("Your message has been sent successfully.");
        reset();
      }, 1000);
    }
  };

  return {
    formData,
    errors,
    isSubmitted,
    handleChange,
    handleSubmit,
  };
}

export default useContactForm;
