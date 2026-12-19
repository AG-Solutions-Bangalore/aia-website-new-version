import { BASE_URL } from "@/api/base-url";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isConfirmedFormSuccess, redirectToThankYou } from "@/lib/thankYou";
import axios from "axios";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import TextCaptcha from "@/components/custom-captcha/text-captcha";

let referralCache = null;
let referralFetchPromise = null;

export default function PdfJoinDialog({
  course,
  buttonlabel,
  triggerClassName,
  buttonClassName,
  extraFormData = {},
  hideLocation = false,
  fieldOrder = "emailFirst",
  submitLabel = "Submit Now",
  successMessage,
}) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    userMobile: "",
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
  const [errors, setErrors] = useState({});
  const [loader, setLoader] = useState(false);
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
    setFormData((prev) => ({
      ...prev,
      utm_source: localStorage.getItem("utm_source") || "",
      utm_medium: localStorage.getItem("utm_medium") || "",
      utm_campaign: localStorage.getItem("utm_campaign") || "",
    }));
  }, []);

  useEffect(() => {
    const loadReferral = async () => {
      if (referralCache) {
        return;
      }
      if (referralFetchPromise) {
        await referralFetchPromise;
        return;
      }

      referralFetchPromise = axios
        .get(`${BASE_URL}/api/fetch-webreffer`)
        .then((res) => {
          const data = res.data.data || [];
          referralCache = data;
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
    if (name === "userMobile") {
      updatedValue = value.replace(/\D/g, "").slice(0, 10);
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
      const payload = {
        ...formData,
        ...extraFormData,
      };
      const res = await axios.post(
        `${BASE_URL}/api/create-webenquiry`,
        payload,
        { headers: { "Content-Type": "application/json" } },
      );
      if (isConfirmedFormSuccess(res)) {
        toast.success(
          successMessage ||
          res.data.msg ||
          "Brochure sent to your email successfully!",
        );
        setFormData({
          userName: "",
          userMobile: "",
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

  const inputStyle = "mt-1 h-9 text-sm focus:border-[#F76B25] focus-visible:ring-1 focus-visible:ring-[#F76B25]";
  const triggerButtonClassName =
    buttonClassName ||
    "bg-[#F76B25] rounded-3xl text-white px-10 py-2.5 font-semibold hover:bg-[#92400E] transition-all cursor-pointer";
  const showPhoneBeforeEmail = fieldOrder === "phoneFirst";

  const nameField = (
    <div>
      <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Name *</Label>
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
  );

  const emailField = (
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
  );

  const phoneField = (
    <div>
      <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Phone Number *</Label>
      <Input
        name="userMobile"
        type="tel"
        value={formData.userMobile}
        onChange={handleChange}
        className={inputStyle}
        maxLength={10}
      />
      {errors.userMobile && (
        <p className="text-red-500 text-xs mt-1">{errors.userMobile}</p>
      )}
    </div>
  );

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          type="button"
          className={`${triggerClassName || ""} ${triggerButtonClassName}`.trim()}
        >
          {buttonlabel || "More Info"}
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
          w-[calc(100%-2rem)] sm:w-full sm:max-w-md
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
        <div className="relative shrink-0 px-5 pt-4 pb-3 sm:px-6">
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Close dialog"
              className="absolute right-3.5 top-3 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-[#F3831C] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F3652]"
            >
              <X size={18} />
            </button>
          </DialogClose>
        </div>

        {/* ── Scrollable form body ── */}
        <div
          className="flex-1 overflow-y-auto overscroll-contain px-5 py-3.5 sm:px-6 sm:py-4 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {nameField}
              {showPhoneBeforeEmail ? phoneField : emailField}
            </div>

            {showPhoneBeforeEmail ? emailField : phoneField}

            {!hideLocation && (
              <div>
                <Label className="text-[#0F3652] font-semibold text-xs sm:text-sm">Location</Label>
                <Input
                  name="userLocation"
                  value={formData.userLocation}
                  onChange={handleChange}
                  className={inputStyle}
                />
              </div>
            )}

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
              {loader ? "Submitting..." : submitLabel}
            </Button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
