"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BASE_URL } from "@/api/base-url";
import { isConfirmedFormSuccess, redirectToThankYou } from "@/lib/thankYou";
import { X } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import TextCaptcha from "@/components/custom-captcha/text-captcha";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

let referralCache = null;
let referralFetchPromise = null;

export default function CfeJoinDialog({
  title,
  subtitle,
  course,
  buttonlabel,
}) {
  const [formData, setFormData] = useState({
    userName: "",
    userMobile: "",
    userWhatsapp: "",
    userEmail: "",
    userLocation: "",
    userMessage: "",
    referred_from: "",
    userType: course || "",
    userCourse: course || "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [loader, setLoader] = useState(false);
  const [referral, setReferral] = useState([]);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [captchaKey, setCaptchaKey] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("utm_source")) {
      localStorage.setItem("utm_source", params.get("utm_source"));
    }
    if (params.get("utm_medium")) {
      localStorage.setItem("utm_medium", params.get("utm_medium"));
    }
    if (params.get("utm_campaign")) {
      localStorage.setItem("utm_campaign", params.get("utm_campaign"));
    }
    setFormData({
      ...formData,
      utm_source: localStorage.getItem("utm_source") || "",
      utm_medium: localStorage.getItem("utm_medium") || "",
      utm_campaign: localStorage.getItem("utm_campaign") || "",
    });
  }, []);

  useEffect(() => {
    const loadReferral = async () => {
      if (referralCache) {
        setReferral(referralCache);
        return;
      }
      if (referralFetchPromise) {
        const data = await referralFetchPromise;
        setReferral(data);
        return;
      }

      referralFetchPromise = axios
        .get(`${BASE_URL}/api/fetch-webreffer`)
        .then((res) => {
          const data = res.data.data || [];
          referralCache = data;
          setReferral(data);
          return data;
        })
        .catch((error) => {
          referralFetchPromise = null;
          console.error("Error fetching referral:", error);
          return [];
        });
    };

    loadReferral();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue = value;
    if (name === "userMobile" || name === "userWhatsapp") {
      updatedValue = value.replace(/\D/g, "");
    }
    setFormData({ ...formData, [name]: updatedValue });
    setErrors((prevErrors) => {
      const updatedErrors = { ...prevErrors };
      delete updatedErrors[name];
      return updatedErrors;
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.userName.trim()) newErrors.userName = "Full name is required";
    if (!formData.userMobile.trim())
      newErrors.userMobile = "Mobile number is required";
    if (!formData.userEmail.trim()) newErrors.userEmail = "Email is required";
    if (!formData.userMessage.trim())
      newErrors.userMessage = "Comments are required";
    if (!captchaVerified)
      newErrors.captcha = "Captcha verification is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoader(true);
    try {
      const res = await axios.post(
        `${BASE_URL}/api/create-webenquiry`,
        formData,
        { headers: { "Content-Type": "application/json" } },
      );
      if (isConfirmedFormSuccess(res)) {
        toast.success(res.data.msg || "Enquiry submitted successfully!");
        setFormData({
          userName: "",
          userMobile: "",
          userWhatsapp: "",
          userEmail: "",
          userLocation: "",
          userMessage: "",
          reffered_from: "",
          userType: course || "",
          userCourse: course || "",
          utm_source: "",
          utm_medium: "",
          utm_campaign: "",
        });
        setCaptchaVerified(false);
        setCaptchaKey((k) => k + 1);
        redirectToThankYou(navigate);
      } else {
        toast.error(res.data.msg || "Something went wrong. Please try again.");
      }
    } catch (error) {
      toast.error(
        error.response?.data ||
        error.message ||
        "Something went wrong. Please try again.",
      );
    } finally {
      setLoader(false);
    }
  };

  const inputStyle = "mt-1 h-9 text-sm focus:border-[#F3831C] focus-visible:ring-1 focus-visible:ring-[#F3831C]";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="flex justify-center">
          <Button className="bg-[#F3831C] text-white px-6 py-2.5 rounded-none font-semibold hover:bg-[#F3831C]/90 transition-all cursor-pointer">
            {buttonlabel || "More Info"}
          </Button>
        </div>
      </DialogTrigger>

      {/* 
        Key fixes:
        - fixed inset-0 overlay with flex centering (no more top-[10%] fighting small screens)
        - w-[calc(100%-2rem)] ensures 1rem margin on each side on tiny phones
        - flex flex-col so header stays fixed and only form body scrolls
        - max-h-[90dvh] uses dynamic viewport height (accounts for mobile browser chrome)
        - Submit button is inside scroll area so it's always reachable
      */}
      <DialogContent
        className="
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[calc(100%-2rem)] sm:w-full sm:max-w-lg
          max-h-[92dvh]
          flex flex-col
          rounded-xl
          p-0
          z-[10001]
          overflow-hidden
          bg-white
          shadow-2xl
          no-scrollbar
        "
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* ── Fixed header (never scrolls away) ── */}
        <div className="relative shrink-0 px-5 pt-4 pb-2.5 sm:px-6 border-b border-slate-100">
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close dialog"
              className="absolute right-3.5 top-3.5 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-[#F3831C] cursor-pointer transition-colors"
            >
              <X size={18} />
            </button>
          </DialogClose>

          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl font-bold text-[#0F3652] text-center pr-6 leading-tight">
              {title || "Join AiA CFE Prep Course"}
            </DialogTitle>
            <p className="text-center text-xs text-slate-600 mt-1">
              {subtitle || "Certified Fraud Examiner Course"}
            </p>
          </DialogHeader>
        </div>

        {/* ── Scrollable form body ── */}
        <div
          className="flex-1 overflow-y-auto overscroll-contain px-5 py-3.5 sm:px-6 sm:py-4 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Full Name *</Label>
                <Input
                  name="userName"
                  value={formData.userName}
                  onChange={handleChange}
                  className={inputStyle}
                />
                {errors.userName && (
                  <p className="text-red-500 text-xs mt-1">{errors.userName}</p>
                )}
              </div>

              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Mobile Number *</Label>
                <Input
                  name="userMobile"
                  type="tel"
                  value={formData.userMobile}
                  onChange={handleChange}
                  className={inputStyle}
                />
                {errors.userMobile && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.userMobile}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Email Address *</Label>
                <Input
                  name="userEmail"
                  type="email"
                  value={formData.userEmail}
                  onChange={handleChange}
                  className={inputStyle}
                />
                {errors.userEmail && (
                  <p className="text-red-500 text-xs mt-1">{errors.userEmail}</p>
                )}
              </div>

              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">WhatsApp Number</Label>
                <Input
                  name="userWhatsapp"
                  type="tel"
                  value={formData.userWhatsapp}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="Add your WhatsApp Number for a quick response"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Location</Label>
                <Input
                  name="userLocation"
                  value={formData.userLocation}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>

              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">
                  How You Know About AIA?
                </Label>
                <Select
                  onValueChange={(value) =>
                    handleChange({ target: { name: "referred_from", value } })
                  }
                  value={formData.referred_from}
                >
                  <SelectTrigger className={`w-full ${inputStyle}`}>
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent className="z-[10002]">
                    {referral.map((item, index) => (
                      <SelectItem key={index} value={item.referred_from}>
                        {item.referred_from}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Comments *</Label>
              <Textarea
                name="userMessage"
                rows={2}
                value={formData.userMessage}
                onChange={handleChange}
                className="mt-1 text-sm focus:border-[#F3831C] focus-visible:ring-1 focus-visible:ring-[#F3831C] resize-none"
              />
              {errors.userMessage && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.userMessage}
                </p>
              )}
            </div>

            <div>
              <TextCaptcha
                key={captchaKey}
                onVerify={(verified) => {
                  setCaptchaVerified(verified);
                  if (verified) {
                    setErrors((prevErrors) => {
                      const updatedErrors = { ...prevErrors };
                      delete updatedErrors.captcha;
                      return updatedErrors;
                    });
                  }
                }}
                onRefresh={() => setCaptchaVerified(false)}
                showVerifyButton={false}
                autoVerify
              />
              {errors.captcha && (
                <p className="text-red-500 text-xs mt-1">{errors.captcha}</p>
              )}
            </div>

            {/* Submit is inside the scroll area — always reachable by scrolling */}
            <Button
              type="submit"
              disabled={loader || !captchaVerified}
              className="w-full bg-[#0F3652] hover:bg-[#0c2c42] text-white py-2.5 rounded-none cursor-pointer mt-1"
            >
              {loader ? "Submitting..." : "Submit Now"}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
