import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCommentDots,
  faFileInvoiceDollar,
} from "@fortawesome/free-solid-svg-icons";
import InputCustom from "../InputCustom/InputCustom";
import SelectCustom from "../SelectCustom/SelectCustom";
import styles from "./Form.module.scss";
import Btn from "../Btn/Btn";
import { useFormik } from "formik";
import { contactFormSchema } from "../../ValidationSchemas/contactFormSchema";
import { toast, ToastContainer } from "react-toastify";

const subjectOptionsContact = [
  { value: "", label: "-- Sélectionnez un sujet --" },
  { value: "general", label: "Informations générales" },
  { value: "partnership", label: "Partenariat ou collaboration" },
  { value: "feedback", label: "Retours et suggestions" },
  { value: "technical", label: "Suivi d'un projet en cours" },
  { value: "other", label: "Autre sujet" },
];

const projectTypeOptions = [
  { value: "", label: "-- Type de projet --" },
  { value: "website", label: "Site web" },
  { value: "mobileApp", label: "Landing-page" },
  { value: "redesign", label: "Site vitrine" },
  { value: "ecommerce", label: "E-commerce" },
];

const delayOptions = [
  { value: "", label: "-- Sélectionnez un délai --" },
  { value: "1 month", label: "1 mois" },
  { value: "3 month", label: "3 mois" },
  { value: "6 month", label: "6 mois" },
  { value: "More than 6 month", label: "plus de 6 mois" },
  { value: "other", label: "Autre" },
];

const budgetOptions = [
  { value: "lt500", label: "Moins de 500 €" },
  { value: "500-1500", label: "500 – 1 500 €" },
  { value: "1500-3000", label: "1 500 – 3 000 €" },
  { value: "gt3000", label: "Plus de 3 000 €" },
  { value: "custom", label: "Autre montant" },
];

const stepLabels = ["Votre demande", "Coordonnées", "Détails"];

const FieldLabel = ({ htmlFor, required = false, children }) => (
  <label className={styles.label} htmlFor={htmlFor}>
    {children}
    {required && (
      <span className={styles.required} aria-hidden="true">
        {" "}
        *
      </span>
    )}
  </label>
);

function Form({ initialType = "" }) {
  const formRef = useRef(null);
  const didInitRef = useRef(false);
  const pendingScrollRef = useRef(null);
  const lastSubmitCountRef = useRef(0);
  const formStartedAtRef = useRef(Date.now());
  const [honeypot, setHoneypot] = useState("");
  const [step, setStep] = useState(initialType ? 1 : 0);

  const formik = useFormik({
    initialValues: {
      lastName: "",
      firstName: "",
      email: "",
      type: initialType || "",
      companyName: "",
      projectType: "",
      projectDescription: "",
      budget: "",
      budgetCustom: "",
      deadline: "",
      otherDelay: "",
      subject: "",
      otherSubject: "",
      contactMessage: "",
    },
    validationSchema: contactFormSchema,
    onSubmit: async (values, { setSubmitting }) => {
      const CLIENT_ID = import.meta.env.PUBLIC_CLIENT_ID;
      const API_KEY = import.meta.env.PUBLIC_API_KEY;
      const API_URL = import.meta.env.PUBLIC_API_URL;
      const requestType = values.type;

      const subjectString =
        values.subject === "other"
          ? values.otherSubject
          : subjectOptionsContact.find((opt) => opt.value === values.subject)
              ?.label || "";

      const projectLabel =
        projectTypeOptions.find((opt) => opt.value === values.projectType)
          ?.label || "";

      const delayLabel =
        values.deadline === "other"
          ? values.otherDelay
          : delayOptions.find((opt) => opt.value === values.deadline)?.label ||
            "";

      const budgetLabel =
        values.budget === "custom"
          ? `${values.budgetCustom} euros`
          : budgetOptions.find((opt) => opt.value === values.budget)?.label ||
            "";

      const payload = {
        name: `${values.firstName} ${values.lastName}`,
        email: values.email,
        message:
          requestType === "quote"
            ? `Entreprise: ${values.companyName}\nProjet: ${projectLabel}\nDescription: ${values.projectDescription}\nBudget: ${budgetLabel}\nDélai: ${delayLabel}`
            : `Sujet: ${subjectString}\nMessage:\n${values.contactMessage}`,
        honeypot,
        formElapsed: Date.now() - formStartedAtRef.current,
      };

      const toastId = toast.loading("⏳ Envoi du message...");

      try {
        const response = await fetch(`${API_URL}/contact/${CLIENT_ID}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (response.ok) {
          toast.update(toastId, {
            render: "✅ Message envoyé avec succès !",
            type: "success",
            isLoading: false,
            autoClose: 3000,
          });
          formik.resetForm();
          setStep(0);
          formStartedAtRef.current = Date.now();
        } else {
          toast.update(toastId, {
            render: `❌ Erreur : ${result.error}`,
            type: "error",
            isLoading: false,
            autoClose: 5000,
          });
        }
      } catch (err) {
        console.error(err);
        toast.update(toastId, {
          render: "❌ Erreur lors de l'envoi du formulaire",
          type: "error",
          isLoading: false,
          autoClose: 5000,
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const selectedType = formik.values.type;

  const getStepFields = () => {
    if (step === 0) return ["type"];
    if (step === 1) return ["lastName", "firstName", "email"];
    if (selectedType === "quote") {
      const fields = [
        "projectType",
        "projectDescription",
        "budget",
        "deadline",
      ];
      if (formik.values.budget === "custom") fields.push("budgetCustom");
      if (formik.values.deadline === "other") fields.push("otherDelay");
      return fields;
    }
    const fields = ["subject", "contactMessage"];
    if (formik.values.subject === "other") fields.push("otherSubject");
    return fields;
  };

  const validateStep = async () => {
    const fields = getStepFields();
    const errors = {};
    for (const field of fields) {
      try {
        await contactFormSchema.validateAt(field, formik.values);
      } catch (err) {
        errors[field] = err.message;
      }
    }
    const touched = { ...formik.touched };
    fields.forEach((f) => {
      touched[f] = true;
    });
    formik.setTouched(touched, false);

    const merged = { ...formik.errors };
    fields.forEach((f) => {
      if (errors[f]) merged[f] = errors[f];
      else delete merged[f];
    });
    formik.setErrors(merged);
    return Object.keys(errors).length === 0;
  };

  const scrollToForm = () => {
    requestAnimationFrame(() => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const handleNext = async () => {
    const ok = await validateStep();
    if (!ok) return;
    setStep((s) => s + 1);
    scrollToForm();
  };

  const handleBack = () => {
    setStep((s) => s - 1);
    scrollToForm();
  };

  useEffect(() => {
    if (didInitRef.current) return;

    const urlType = new URLSearchParams(window.location.search).get("type");
    const type = initialType || urlType;
    if (!type) return;

    didInitRef.current = true;
    if (!initialType) {
      formik.setFieldValue("type", type);
      formik.setFieldValue("subject", "");
      formik.setFieldValue("deadline", "");
    }
    pendingScrollRef.current = type;
  }, [initialType, formik]);

  useEffect(() => {
    if (
      !pendingScrollRef.current ||
      formik.values.type !== pendingScrollRef.current
    )
      return;
    pendingScrollRef.current = null;
    setStep(1);
    scrollToForm();
    requestAnimationFrame(() => {
      document.getElementById("lastName")?.focus({ preventScroll: true });
    });
  }, [formik.values.type]);

  useEffect(() => {
    if (formik.submitCount === lastSubmitCountRef.current) return;
    lastSubmitCountRef.current = formik.submitCount;
    if (Object.keys(formik.errors).length > 0 && formRef.current) {
      formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [formik.submitCount, formik.errors]);

  const handleTypeChange = (value) => {
    formik.setFieldValue("type", value);
    formik.setFieldValue("subject", "");
    formik.setFieldValue("otherSubject", "");
    formik.setFieldValue("deadline", "");
    formik.setFieldValue("otherDelay", "");
    const touched = { ...formik.touched };
    delete touched.type;
    formik.setTouched(touched, false);
    const errors = { ...formik.errors };
    delete errors.type;
    formik.setErrors(errors);
  };

  const typeLabel =
    selectedType === "quote" ? "Demander un devis" : "Demander des informations";
  const TypeIcon =
    selectedType === "quote" ? faFileInvoiceDollar : faCommentDots;

  return (
    <div className={styles.container}>
      <form ref={formRef} onSubmit={formik.handleSubmit}>
        <ol className={styles.progress} aria-label="Progression du formulaire">
          {stepLabels.map((label, index) => (
            <li
              key={label}
              className={`${styles.progressItem} ${
                index === step ? styles.progressActive : ""
              } ${index < step ? styles.progressDone : ""}`}
              aria-current={index === step ? "step" : undefined}
            >
              <span className={styles.progressNum} aria-hidden="true">
                {index < step ? (
                  <FontAwesomeIcon icon={faCheck} />
                ) : (
                  index + 1
                )}
              </span>
              <span className={styles.progressLabel}>{label}</span>
            </li>
          ))}
        </ol>

        {step > 0 && (
          <div className={styles.recap}>
            <FontAwesomeIcon icon={TypeIcon} aria-hidden="true" />
            <span>{typeLabel}</span>
            <button
              type="button"
              className={styles.recapEdit}
              onClick={() => {
                setStep(0);
                scrollToForm();
              }}
            >
              Modifier
            </button>
          </div>
        )}

        {step === 0 && (
          <div
            className={styles.typeGroup}
            role="group"
            aria-label="Votre demande"
          >
            <span className={styles.groupLabel}>
              Quelle est votre demande ?
              <span className={styles.required} aria-hidden="true">
                {" "}
                *
              </span>
            </span>
            <div className={styles.typeCards}>
              <button
                type="button"
                className={`${styles.typeCard} ${
                  selectedType === "contact" ? styles.typeCardActive : ""
                }`}
                aria-pressed={selectedType === "contact"}
                onClick={() => handleTypeChange("contact")}
              >
                <FontAwesomeIcon
                  icon={faCommentDots}
                  className={styles.typeIcon}
                  aria-hidden="true"
                />
                <span className={styles.typeCardTitle}>
                  Demander des informations
                </span>
                <span className={styles.typeCardDesc}>
                  Une question, un suivi de projet ou un retour.
                </span>
              </button>
              <button
                type="button"
                className={`${styles.typeCard} ${
                  selectedType === "quote" ? styles.typeCardActive : ""
                }`}
                aria-pressed={selectedType === "quote"}
                onClick={() => handleTypeChange("quote")}
              >
                <FontAwesomeIcon
                  icon={faFileInvoiceDollar}
                  className={styles.typeIcon}
                  aria-hidden="true"
                />
                <span className={styles.typeCardTitle}>Demander un devis</span>
                <span className={styles.typeCardDesc}>
                  Décrivez votre projet, recevez une estimation.
                </span>
              </button>
            </div>
            {formik.touched.type && formik.errors.type && (
              <div className={styles.error}>{formik.errors.type}</div>
            )}
          </div>
        )}

        {step === 1 && (
          <>
            <div className={styles.row}>
              <div>
                <FieldLabel htmlFor="lastName" required>
                  Nom
                </FieldLabel>
                <InputCustom
                  id="lastName"
                  name="lastName"
                  placeholder="Votre nom"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <div className={styles.error}>{formik.errors.lastName}</div>
                )}
              </div>
              <div>
                <FieldLabel htmlFor="firstName" required>
                  Prénom
                </FieldLabel>
                <InputCustom
                  id="firstName"
                  name="firstName"
                  placeholder="Votre prénom"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <div className={styles.error}>{formik.errors.firstName}</div>
                )}
              </div>
            </div>
            <div className={styles.field}>
              <FieldLabel htmlFor="email" required>
                Email
              </FieldLabel>
              <InputCustom
                id="email"
                name="email"
                type="email"
                placeholder="vous@exemple.fr"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email && (
                <div className={styles.error}>{formik.errors.email}</div>
              )}
            </div>
          </>
        )}

        {step === 2 && selectedType === "quote" && (
          <>
            <div className={styles.field}>
              <FieldLabel htmlFor="companyName">
                Entreprise / organisation
              </FieldLabel>
              <InputCustom
                id="companyName"
                name="companyName"
                placeholder="Nom de l'entreprise (optionnel)"
                value={formik.values.companyName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </div>
            <div className={styles.field}>
              <FieldLabel htmlFor="projectType" required>
                Type de projet
              </FieldLabel>
              <SelectCustom
                id="projectType"
                name="projectType"
                options={projectTypeOptions}
                value={formik.values.projectType || ""}
                onChange={formik.handleChange}
                onBlur={() => formik.setFieldTouched("projectType", true)}
              />
              {formik.touched.projectType && formik.errors.projectType && (
                <div className={styles.error}>{formik.errors.projectType}</div>
              )}
            </div>
            <div className={styles.field}>
              <FieldLabel htmlFor="projectDescription" required>
                Description du projet
              </FieldLabel>
              <textarea
                id="projectDescription"
                name="projectDescription"
                placeholder="Objectifs, fonctionnalités souhaitées, références…"
                className={styles.textarea}
                value={formik.values.projectDescription}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              {formik.touched.projectDescription &&
                formik.errors.projectDescription && (
                  <div className={styles.error}>
                    {formik.errors.projectDescription}
                  </div>
                )}
            </div>
            <div className={styles.field}>
              <FieldLabel htmlFor="budget" required>
                Budget estimé
              </FieldLabel>
              <div
                className={styles.chips}
                role="group"
                aria-label="Budget estimé"
              >
                {budgetOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`${styles.chip} ${
                      formik.values.budget === option.value
                        ? styles.chipActive
                        : ""
                    }`}
                    aria-pressed={formik.values.budget === option.value}
                    onClick={() => {
                      formik.setFieldValue("budget", option.value);
                      formik.setFieldTouched("budget", true);
                      const errors = { ...formik.errors };
                      delete errors.budget;
                      formik.setErrors(errors);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {formik.values.budget === "custom" && (
                <InputCustom
                  id="budget"
                  name="budgetCustom"
                  placeholder="Montant en euros"
                  maxLength={5}
                  value={formik.values.budgetCustom}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              )}
              {formik.touched.budget && formik.errors.budget && (
                <div className={styles.error}>{formik.errors.budget}</div>
              )}
              {formik.touched.budgetCustom && formik.errors.budgetCustom && (
                <div className={styles.error}>{formik.errors.budgetCustom}</div>
              )}
            </div>
            <div className={styles.field}>
              <FieldLabel htmlFor="deadline">Délai souhaité</FieldLabel>
              <SelectCustom
                id="deadline"
                name="deadline"
                options={delayOptions}
                value={formik.values.deadline || ""}
                onChange={formik.handleChange}
                onBlur={() => formik.setFieldTouched("deadline", true)}
              />
              {formik.touched.deadline && formik.errors.deadline && (
                <div className={styles.error}>{formik.errors.deadline}</div>
              )}
            </div>

            {formik.values.deadline === "other" && (
              <div className={styles.field}>
                <FieldLabel htmlFor="otherDelay">Précisez un délai</FieldLabel>
                <InputCustom
                  id="otherDelay"
                  name="otherDelay"
                  placeholder="Ex : avant juin"
                  value={formik.values.otherDelay}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.otherDelay && formik.errors.otherDelay && (
                  <div className={styles.error}>{formik.errors.otherDelay}</div>
                )}
              </div>
            )}
          </>
        )}

        {step === 2 && selectedType === "contact" && (
          <>
            <div className={styles.field}>
              <FieldLabel htmlFor="subject" required>
                Sujet
              </FieldLabel>
              <SelectCustom
                id="subject"
                name="subject"
                options={subjectOptionsContact}
                value={formik.values.subject || ""}
                onChange={formik.handleChange}
                onBlur={() => formik.setFieldTouched("subject", true)}
              />
              {formik.touched.subject && formik.errors.subject && (
                <div className={styles.error}>{formik.errors.subject}</div>
              )}
            </div>
            {formik.values.subject === "other" && (
              <div className={styles.field}>
                <FieldLabel htmlFor="otherSubject">
                  Précisez votre sujet
                </FieldLabel>
                <InputCustom
                  id="otherSubject"
                  name="otherSubject"
                  placeholder="Votre sujet"
                  value={formik.values.otherSubject}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
                {formik.touched.otherSubject && formik.errors.otherSubject && (
                  <div className={styles.error}>
                    {formik.errors.otherSubject}
                  </div>
                )}
              </div>
            )}
            <div className={styles.field}>
              <FieldLabel htmlFor="contactMessage" required>
                Votre message
              </FieldLabel>
              <textarea
                id="contactMessage"
                name="contactMessage"
                placeholder="Écrivez votre message…"
                className={styles.textarea}
                value={formik.values.contactMessage}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              ></textarea>
              {formik.touched.contactMessage &&
                formik.errors.contactMessage && (
                  <div className={styles.error}>
                    {formik.errors.contactMessage}
                  </div>
                )}
            </div>
          </>
        )}

        {/* Champ piège invisible : doit rester vide pour les humains */}
        <input
          type="text"
          name="honeypot"
          className={styles.honeypot}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />

        <div className={styles.navRow}>
          {step > 0 && (
            <button
              type="button"
              className={styles.btnBack}
              onClick={handleBack}
            >
              Précédent
            </button>
          )}
          {step < 2 && (
            <button type="button" className={styles.btnNext} onClick={handleNext}>
              Continuer
            </button>
          )}
          {step === 2 && (
            <Btn
              type="submit"
              buttonStyle={{
                "--btn-bg": "#006ea3",
                "--btn-color": "white",
                "--btn-border": "#006ea3",
                "--btn-hover-bg": "#024567",
                "--btn-hover-color": "white",
                "--btn-hover-border": "#024567",
                borderRadius: "10px",
                flex: "1",
                opacity: formik.isSubmitting ? 0.6 : 1,
                cursor: formik.isSubmitting ? "not-allowed" : "pointer",
              }}
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Envoi..." : "Envoyer ma demande"}
            </Btn>
          )}
        </div>
      </form>
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </div>
  );
}

export default Form;
