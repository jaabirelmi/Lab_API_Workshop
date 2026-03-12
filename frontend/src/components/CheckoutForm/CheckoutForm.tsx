import { useState } from "react";
import { useCartContext } from "../../context/CartContext";
import styles from "./CheckoutForm.module.css";

interface FormData {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialFormData: FormData = {
  fullName: "",
  email: "",
  address: "",
  city: "",
  state: "",
  zipCode: "",
};

const US_STATES = [
  { value: "OH", label: "Ohio" },
  { value: "CA", label: "California" },
  { value: "NY", label: "New York" },
  { value: "TX", label: "Texas" },
  { value: "FL", label: "Florida" },
  { value: "AL", label: "Alabama" },
  { value: "AK", label: "Alaska" },
  { value: "AZ", label: "Arizona" },
  { value: "AR", label: "Arkansas" },
  { value: "CO", label: "Colorado" },
  { value: "CT", label: "Connecticut" },
  { value: "DE", label: "Delaware" },
  { value: "GA", label: "Georgia" },
  { value: "HI", label: "Hawaii" },
  { value: "ID", label: "Idaho" },
  { value: "IL", label: "Illinois" },
  { value: "IN", label: "Indiana" },
  { value: "IA", label: "Iowa" },
  { value: "KS", label: "Kansas" },
  { value: "KY", label: "Kentucky" },
  { value: "LA", label: "Louisiana" },
  { value: "ME", label: "Maine" },
  { value: "MD", label: "Maryland" },
  { value: "MA", label: "Massachusetts" },
  { value: "MI", label: "Michigan" },
  { value: "MN", label: "Minnesota" },
  { value: "MS", label: "Mississippi" },
  { value: "MO", label: "Missouri" },
  { value: "MT", label: "Montana" },
  { value: "NE", label: "Nebraska" },
  { value: "NV", label: "Nevada" },
  { value: "NH", label: "New Hampshire" },
  { value: "NJ", label: "New Jersey" },
  { value: "NM", label: "New Mexico" },
  { value: "NC", label: "North Carolina" },
  { value: "ND", label: "North Dakota" },
  { value: "OK", label: "Oklahoma" },
  { value: "OR", label: "Oregon" },
  { value: "PA", label: "Pennsylvania" },
  { value: "RI", label: "Rhode Island" },
  { value: "SC", label: "South Carolina" },
  { value: "SD", label: "South Dakota" },
  { value: "TN", label: "Tennessee" },
  { value: "UT", label: "Utah" },
  { value: "VT", label: "Vermont" },
  { value: "VA", label: "Virginia" },
  { value: "WA", label: "Washington" },
  { value: "WV", label: "West Virginia" },
  { value: "WI", label: "Wisconsin" },
  { value: "WY", label: "Wyoming" },
];

function validateField(name: keyof FormData, value: string): string {
  switch (name) {
    case "fullName":
      if (!value.trim()) return "Full name is required.";
      if (value.trim().length < 2) return "Full name must be at least 2 characters.";
      return "";
    case "email":
      if (!value.trim()) return "Email is required.";
      if (!value.includes("@")) return "Email must contain @.";
      return "";
    case "address":
      if (!value.trim()) return "Shipping address is required.";
      if (value.trim().length < 5) return "Address must be at least 5 characters.";
      return "";
    case "city":
      if (!value.trim()) return "City is required.";
      return "";
    case "state":
      if (!value) return "State is required.";
      return "";
    case "zipCode":
      if (!value.trim()) return "Zip code is required.";
      if (!/^\d{5}$/.test(value.trim())) return "Zip code must be 5 digits.";
      return "";
  }
}

function validateAll(data: FormData): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(data) as Array<keyof FormData>).forEach((field) => {
    const msg = validateField(field, data[field]);
    if (msg) errors[field] = msg;
  });
  return errors;
}

export function CheckoutForm() {
  const { dispatch, cartItemCount, cartTotal } = useCartContext();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched.has(name)) {
      const msg = validateField(name as keyof FormData, value);
      setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
    }
  }

  function handleBlur(
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setTouched((prev) => new Set(prev).add(name));
    const msg = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const allErrors = validateAll(formData);
    const allFields = new Set(Object.keys(formData));
    setTouched(allFields);

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" });
      setIsSubmitting(false);
      setOrderPlaced(true);
    }, 1500);
  }

  if (orderPlaced) {
    return (
      <div className={styles.success} role="alert">
        <p className={styles.successMessage}>
          Order placed! Thank you for shopping at Buckeye Marketplace.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.orderSummary}>
        <span>Items: {cartItemCount}</span>
        <span>Order total: <strong>${cartTotal.toFixed(2)}</strong></span>
      </div>

      {/* Full Name */}
      <div className={styles.field}>
        <label htmlFor="fullName" className={styles.label}>
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          className={styles.input}
          value={formData.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.has("fullName") && !!errors.fullName}
          aria-describedby={errors.fullName && touched.has("fullName") ? "fullName-error" : undefined}
          autoComplete="name"
        />
        {touched.has("fullName") && errors.fullName && (
          <span id="fullName-error" className={styles.error} role="alert">
            {errors.fullName}
          </span>
        )}
      </div>

      {/* Email */}
      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={styles.input}
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.has("email") && !!errors.email}
          aria-describedby={errors.email && touched.has("email") ? "email-error" : undefined}
          autoComplete="email"
        />
        {touched.has("email") && errors.email && (
          <span id="email-error" className={styles.error} role="alert">
            {errors.email}
          </span>
        )}
      </div>

      {/* Shipping Address */}
      <div className={styles.field}>
        <label htmlFor="address" className={styles.label}>
          Shipping Address
        </label>
        <input
          id="address"
          name="address"
          type="text"
          className={styles.input}
          value={formData.address}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.has("address") && !!errors.address}
          aria-describedby={errors.address && touched.has("address") ? "address-error" : undefined}
          autoComplete="street-address"
        />
        {touched.has("address") && errors.address && (
          <span id="address-error" className={styles.error} role="alert">
            {errors.address}
          </span>
        )}
      </div>

      {/* City */}
      <div className={styles.field}>
        <label htmlFor="city" className={styles.label}>
          City
        </label>
        <input
          id="city"
          name="city"
          type="text"
          className={styles.input}
          value={formData.city}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.has("city") && !!errors.city}
          aria-describedby={errors.city && touched.has("city") ? "city-error" : undefined}
          autoComplete="address-level2"
        />
        {touched.has("city") && errors.city && (
          <span id="city-error" className={styles.error} role="alert">
            {errors.city}
          </span>
        )}
      </div>

      <div className={styles.row}>
        {/* State */}
        <div className={styles.field}>
          <label htmlFor="state" className={styles.label}>
            State
          </label>
          <select
            id="state"
            name="state"
            className={styles.select}
            value={formData.state}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.has("state") && !!errors.state}
            aria-describedby={errors.state && touched.has("state") ? "state-error" : undefined}
            autoComplete="address-level1"
          >
            <option value="">Select a state</option>
            {US_STATES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          {touched.has("state") && errors.state && (
            <span id="state-error" className={styles.error} role="alert">
              {errors.state}
            </span>
          )}
        </div>

        {/* Zip Code */}
        <div className={styles.field}>
          <label htmlFor="zipCode" className={styles.label}>
            Zip Code
          </label>
          <input
            id="zipCode"
            name="zipCode"
            type="text"
            inputMode="numeric"
            maxLength={5}
            className={styles.input}
            value={formData.zipCode}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.has("zipCode") && !!errors.zipCode}
            aria-describedby={errors.zipCode && touched.has("zipCode") ? "zipCode-error" : undefined}
            autoComplete="postal-code"
          />
          {touched.has("zipCode") && errors.zipCode && (
            <span id="zipCode-error" className={styles.error} role="alert">
              {errors.zipCode}
            </span>
          )}
        </div>
      </div>

      <button
        type="submit"
        className={styles.submitButton}
        disabled={isSubmitting || cartItemCount === 0}
        aria-label="Place order"
      >
        {isSubmitting ? "Processing..." : "Place Order"}
      </button>
    </form>
  );
}
