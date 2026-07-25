import { useEffect, useState } from "react";
import "./App.css";

const initialTaxFields = {
  wages: {
    id: "wages",
    name: "Wages",
    formLine: "Form 1040 · Line 1a",
    value: "$87,460",
    confidence: "98% · High",
    confidenceClass: "confidence-high",
    status: "Verified",
    statusClass: "verified-label",
    sourceType: "W-2",
    documentTitle: "Wage and Tax Statement",
    page: "Page 1 of 1",
    organization: "Crestline Health Systems",
    payerId: "Employer ID: 84-2196738",
    recipient: "Emily Carter",
    recipientId: "Taxpayer ID: XXX-XX-4821",
    taxYear: "2025",
    sourceSection: "Box 1",
    sourceDescription: "Wages, tips and other compensation",
    sourceValue: "$87,460.00",
    explanation:
      "The AI extracted the amount from Box 1 of the 2025 W-2 and mapped it directly to Form 1040, Line 1a.",
    confidenceDetail:
      "The taxpayer name, tax year, employer information and Box 1 label all matched.",
    aiLabel: "Verified by human",
    isLocked: false,
    history: [
      "AI extracted $87,460 from W-2 Box 1.",
      "Sandya Bethina reviewed the source document and verified $87,460.",
    ],
  },

  interest: {
    id: "interest",
    name: "Interest income",
    formLine: "Schedule B · Line 1",
    value: "$1,372",
    confidence: "72% · Review",
    confidenceClass: "confidence-medium",
    status: "Needs review",
    statusClass: "review-label",
    sourceType: "1099-INT",
    documentTitle: "Interest Income",
    page: "Page 1 of 1",
    organization: "Pacific Trust Bank",
    payerId: "Payer ID: 76-8452190",
    recipient: "Emily Carter",
    recipientId: "Taxpayer ID: XXX-XX-4821",
    taxYear: "2025",
    sourceSection: "Box 1",
    sourceDescription: "Interest income",
    sourceValue: "$1,427.00",
    explanation:
      "The AI extracted $1,372 from Box 1 of the 2025 1099-INT. The source document appears to show $1,427, but the final digit is unclear, so human review is required.",
    confidenceDetail:
      "The document image is slightly unclear around the final digits. The reviewer should compare the extracted value with the highlighted source.",
    aiLabel: "AI generated",
    isLocked: false,
    history: [
      "AI extracted $1,372 from 1099-INT Box 1 with 72% confidence.",
    ],
  },

  mortgage: {
    id: "mortgage",
    name: "Mortgage interest",
    formLine: "Schedule A · Line 8a",
    value: "$17,845",
    confidence: "91% · High",
    confidenceClass: "confidence-high",
    status: "Human corrected",
    statusClass: "corrected-label",
    sourceType: "Form 1098",
    documentTitle: "Mortgage Interest Statement",
    page: "Page 1 of 1",
    organization: "Summit Home Finance",
    payerId: "Lender ID: 91-6743825",
    recipient: "Emily Carter",
    recipientId: "Loan ending: 3814",
    taxYear: "2025",
    sourceSection: "Box 1",
    sourceDescription: "Mortgage interest received",
    sourceValue: "$17,845.00",
    explanation:
      "The AI first extracted $17,485. The reviewer checked Box 1 and corrected the return value to $17,845.",
    confidenceDetail:
      "The current return value was entered and confirmed by the human reviewer.",
    aiLabel: "Human corrected",
    isLocked: false,
    history: [
      "AI extracted $17,485 from Form 1098 Box 1.",
      "Sandya Bethina corrected the value to $17,845 after reviewing the source document.",
    ],
  },

  taxableIncome: {
    id: "taxableIncome",
    name: "Taxable income",
    formLine: "Form 1040 · Line 15",
    value: "$71,284",
    confidence: "System calculated",
    confidenceClass: "calculated-label",
    status: "Locked",
    statusClass: "locked-label",
    sourceType: "Calculated field",
    documentTitle: "Taxable Income Calculation",
    page: "Multiple verified sources",
    organization: "2025 Individual Tax Return",
    payerId: "System calculation",
    recipient: "Emily Carter",
    recipientId: "Form 1040",
    taxYear: "2025",
    sourceSection: "Calculation",
    sourceDescription: "Adjusted gross income minus deductions",
    sourceValue: "$71,284.00",
    explanation:
      "This value was calculated from verified income and deduction fields. It was locked after calculation review.",
    confidenceDetail:
      "This is a system-calculated field. Its supporting values must be reviewed rather than editing the calculated result directly.",
    aiLabel: "Locked",
    isLocked: true,
    calculation: [
      {
        label: "Adjusted gross income",
        value: "$84,129",
      },
      {
        label: "Standard deduction",
        value: "− $12,845",
      },
      {
        label: "Taxable income",
        value: "$71,284",
        total: true,
      },
    ],
    history: [
      "The system calculated taxable income using verified return fields.",
      "Sandya Bethina reviewed the calculation.",
      "The calculated field was locked to prevent direct editing.",
    ],
  },
};

const initialDashboardReturns = [
  {
    id: "emily-carter",
    clientName: "Emily Carter",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "needs-review",
    statusLabel: "Needs review",
    statusClass: "dashboard-review-label",
    priority: "High priority",
    priorityClass: "priority-high",
    nextAction: "Review low-confidence interest income",
    details: "1 field requires human review",
    dueDate: "Due April 10",
    canOpen: true,
  },
  {
    id: "daniel-johnson",
    clientName: "Daniel Johnson",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "needs-review",
    statusLabel: "Needs review",
    statusClass: "dashboard-review-label",
    priority: "Medium priority",
    priorityClass: "priority-medium",
    nextAction: "Confirm business mileage deduction",
    details: "2 fields require human review",
    dueDate: "Due April 12",
    canOpen: false,
  },
  {
    id: "priya-sharma",
    clientName: "Priya Sharma",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "needs-review",
    statusLabel: "Needs review",
    statusClass: "dashboard-review-label",
    priority: "Medium priority",
    priorityClass: "priority-medium",
    nextAction: "Review charitable contribution mapping",
    details: "1 field requires human review",
    dueDate: "Due April 14",
    canOpen: false,
  },
  {
    id: "michael-brown",
    clientName: "Michael Brown",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "waiting",
    statusLabel: "Waiting on client",
    statusClass: "dashboard-waiting-label",
    priority: "Client action",
    priorityClass: "priority-client",
    nextAction: "Request missing Form 1099-NEC",
    details: "Document request sent yesterday",
    dueDate: "Follow up April 8",
    canOpen: false,
  },
  {
    id: "sophia-martinez",
    clientName: "Sophia Martinez",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "waiting",
    statusLabel: "Waiting on client",
    statusClass: "dashboard-waiting-label",
    priority: "Client action",
    priorityClass: "priority-client",
    nextAction: "Collect dependent care statement",
    details: "Client uploaded 4 of 5 documents",
    dueDate: "Follow up April 9",
    canOpen: false,
  },
  {
    id: "james-wilson",
    clientName: "James Wilson",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "ready",
    statusLabel: "Ready to file",
    statusClass: "dashboard-ready-label",
    priority: "Final review",
    priorityClass: "priority-ready",
    nextAction: "Complete final filing approval",
    details: "All tax fields reviewed",
    dueDate: "Ready today",
    canOpen: false,
  },
  {
    id: "olivia-davis",
    clientName: "Olivia Davis",
    returnType: "2025 Individual Tax Return · Form 1040",
    status: "ready",
    statusLabel: "Ready to file",
    statusClass: "dashboard-ready-label",
    priority: "Final review",
    priorityClass: "priority-ready",
    nextAction: "Confirm e-file authorization",
    details: "Return passed final validation",
    dueDate: "Ready today",
    canOpen: false,
  },
];

const fieldFilterOptions = [
  { id: "all", label: "All" },
  { id: "needs-review", label: "Needs Review" },
  { id: "verified", label: "Verified" },
  { id: "corrected", label: "Corrected" },
  { id: "locked", label: "Locked" },
];

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [dashboardFilter, setDashboardFilter] = useState("needs-review");
  const [dashboardReturns, setDashboardReturns] = useState(
    initialDashboardReturns,
  );

  const [selectedField, setSelectedField] = useState("interest");
  const [taxFields, setTaxFields] = useState(initialTaxFields);

  const [searchTerm, setSearchTerm] = useState("");
  const [fieldFilter, setFieldFilter] = useState("all");

  const [isCorrectionOpen, setIsCorrectionOpen] = useState(false);
  const [correctedValue, setCorrectedValue] = useState("");
  const [correctionReason, setCorrectionReason] = useState("");
  const [correctionNote, setCorrectionNote] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isFinalizeOpen, setIsFinalizeOpen] = useState(false);
  const [isCompletionOpen, setIsCompletionOpen] = useState(false);
  const [isReviewFinalized, setIsReviewFinalized] = useState(false);

  const activeField = taxFields[selectedField];
  const allFields = Object.values(taxFields);

  const reviewedFields = allFields.filter((field) =>
    ["Verified", "Human corrected", "Locked"].includes(field.status),
  ).length;

  const verifiedCount = allFields.filter(
    (field) => field.status === "Verified",
  ).length;

  const correctedCount = allFields.filter(
    (field) => field.status === "Human corrected",
  ).length;

  const lockedCount = allFields.filter(
    (field) => field.status === "Locked",
  ).length;

  const needsReviewCount = allFields.filter(
    (field) => field.status === "Needs review",
  ).length;

  const reviewPercentage = Math.round(
    (reviewedFields / allFields.length) * 100,
  );

  const canFinalize =
    reviewPercentage === 100 &&
    needsReviewCount === 0 &&
    !isReviewFinalized;

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();

  const filteredFields = allFields.filter((field) => {
    const matchesSearch =
      field.name.toLowerCase().includes(normalizedSearchTerm) ||
      field.formLine.toLowerCase().includes(normalizedSearchTerm) ||
      field.sourceType.toLowerCase().includes(normalizedSearchTerm) ||
      field.status.toLowerCase().includes(normalizedSearchTerm);

    let matchesFilter = true;

    if (fieldFilter === "needs-review") {
      matchesFilter = field.status === "Needs review";
    }

    if (fieldFilter === "verified") {
      matchesFilter = field.status === "Verified";
    }

    if (fieldFilter === "corrected") {
      matchesFilter = field.status === "Human corrected";
    }

    if (fieldFilter === "locked") {
      matchesFilter = field.status === "Locked";
    }

    return matchesSearch && matchesFilter;
  });

  const filteredDashboardReturns = dashboardReturns.filter((taxReturn) => {
    if (dashboardFilter === "all") {
      return true;
    }

    return taxReturn.status === dashboardFilter;
  });

  const dashboardFilters = [
    {
      id: "all",
      title: "All active returns",
      count: dashboardReturns.length,
      description: "Across the current review workspace",
    },
    {
      id: "needs-review",
      title: "Needs review",
      count: isReviewFinalized ? 7 : 8,
      description: "Across active client returns",
    },
    {
      id: "waiting",
      title: "Waiting on clients",
      count: 5,
      description: "Documents are still required",
    },
    {
      id: "ready",
      title: "Ready to file",
      count: isReviewFinalized ? 13 : 12,
      description: "Final filing action required",
    },
  ];

  const selectedDashboardFilter = dashboardFilters.find(
    (filter) => filter.id === dashboardFilter,
  );

  useEffect(() => {
    if (filteredFields.length === 0) {
      return;
    }

    const selectedFieldIsVisible = filteredFields.some(
      (field) => field.id === selectedField,
    );

    if (!selectedFieldIsVisible) {
      setSelectedField(filteredFields[0].id);
      setSuccessMessage("");
    }
  }, [filteredFields, selectedField]);

  function selectField(fieldId) {
    setSelectedField(fieldId);
    setSuccessMessage("");
  }

  function clearSearchAndFilters() {
    setSearchTerm("");
    setFieldFilter("all");
    setSelectedField("interest");
    setSuccessMessage("");
  }

  function openClientReturn(taxReturn) {
    if (!taxReturn.canOpen) {
      return;
    }

    setCurrentPage("return");
    setSelectedField("interest");
    setSearchTerm("");
    setFieldFilter("all");
    setSuccessMessage("");
  }

  function openCorrectionPopup() {
    if (
      isReviewFinalized ||
      activeField.isLocked ||
      activeField.status === "Verified" ||
      activeField.status === "Human corrected"
    ) {
      return;
    }

    const numberOnly = activeField.value.replace(/[$,]/g, "");

    setCorrectedValue(numberOnly);
    setCorrectionReason("");
    setCorrectionNote("");
    setFormError("");
    setIsCorrectionOpen(true);
  }

  function closeCorrectionPopup() {
    setIsCorrectionOpen(false);
    setFormError("");
  }

  function saveCorrection(event) {
    event.preventDefault();

    const number = Number(correctedValue);

    if (!correctedValue.trim() || Number.isNaN(number) || number < 0) {
      setFormError("Enter a valid corrected amount.");
      return;
    }

    if (!correctionReason) {
      setFormError("Select a reason for the correction.");
      return;
    }

    const formattedValue = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(number);

    const historyMessage = correctionNote.trim()
      ? `Sandya Bethina corrected the return value to ${formattedValue}. Reason: ${correctionReason}. Note: ${correctionNote.trim()}`
      : `Sandya Bethina corrected the return value to ${formattedValue}. Reason: ${correctionReason}.`;

    setTaxFields((currentFields) => ({
      ...currentFields,
      [selectedField]: {
        ...currentFields[selectedField],
        value: formattedValue,
        status: "Human corrected",
        statusClass: "corrected-label",
        aiLabel: "Human corrected",
        confidenceDetail:
          "The current return value was entered and confirmed by the human reviewer. The original AI confidence remains part of the audit trail.",
        history: [
          ...currentFields[selectedField].history,
          historyMessage,
        ],
      },
    }));

    setSuccessMessage(
      "Correction saved and added to the review history.",
    );

    setIsCorrectionOpen(false);
  }

  function approveValue() {
    if (
      isReviewFinalized ||
      activeField.isLocked ||
      activeField.status === "Verified" ||
      activeField.status === "Human corrected"
    ) {
      return;
    }

    const historyMessage = `Sandya Bethina compared the return value with the source document and verified ${activeField.value}.`;

    setTaxFields((currentFields) => ({
      ...currentFields,
      [selectedField]: {
        ...currentFields[selectedField],
        status: "Verified",
        statusClass: "verified-label",
        aiLabel: "Verified by human",
        confidenceDetail:
          "The source document and current return value were reviewed and approved by Sandya Bethina.",
        history: [
          ...currentFields[selectedField].history,
          historyMessage,
        ],
      },
    }));

    setSuccessMessage("Value approved successfully.");
  }

  function openFinalizeConfirmation() {
    if (!canFinalize) {
      return;
    }

    setIsFinalizeOpen(true);
  }

  function finalizeReview() {
    setIsReviewFinalized(true);
    setIsFinalizeOpen(false);
    setIsCompletionOpen(true);
    setSuccessMessage("");

    setDashboardReturns((currentReturns) =>
      currentReturns.map((taxReturn) =>
        taxReturn.id === "emily-carter"
          ? {
              ...taxReturn,
              status: "ready",
              statusLabel: "Ready to file",
              statusClass: "dashboard-ready-label",
              priority: "Final review complete",
              priorityClass: "priority-ready",
              nextAction: "Complete e-file authorization",
              details: "All fields reviewed and audit trail saved",
              dueDate: "Ready today",
            }
          : taxReturn,
      ),
    );
  }

  function closeCompletionAndReturn() {
    setIsCompletionOpen(false);
    setCurrentPage("dashboard");
    setDashboardFilter("ready");
    setSearchTerm("");
    setFieldFilter("all");
  }

  function getFieldFilterCount(filterId) {
    if (filterId === "all") {
      return allFields.length;
    }

    if (filterId === "needs-review") {
      return needsReviewCount;
    }

    if (filterId === "verified") {
      return verifiedCount;
    }

    if (filterId === "corrected") {
      return correctedCount;
    }

    if (filterId === "locked") {
      return lockedCount;
    }

    return 0;
  }

  function renderFieldAction() {
    if (isReviewFinalized) {
      return (
        <div className="completed-message finalized-field-message">
          <strong>✓ Final review completed</strong>
          <p>
            This return is ready for filing. Its reviewed values are now
            read-only to protect the completed audit trail.
          </p>
        </div>
      );
    }

    if (activeField.isLocked) {
      return (
        <div className="locked-message">
          <strong>🔒 This field is locked</strong>
          <p>
            This is a calculated field. Review its supporting values rather
            than editing the result directly.
          </p>
        </div>
      );
    }

    if (activeField.status === "Verified") {
      return (
        <div className="completed-message verified-message">
          <strong>✓ Review completed</strong>
          <p>
            This value was compared with its source document and verified by
            Sandya Bethina.
          </p>
        </div>
      );
    }

    if (activeField.status === "Human corrected") {
      return (
        <div className="completed-message corrected-message">
          <strong>✓ Human correction completed</strong>
          <p>
            This value was corrected and confirmed by Sandya Bethina. The
            original AI result remains in the review history.
          </p>
        </div>
      );
    }

    return (
      <div className="source-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={openCorrectionPopup}
        >
          Correct value
        </button>

        <button
          type="button"
          className="approve-button"
          onClick={approveValue}
        >
          Approve value
        </button>
      </div>
    );
  }

  if (currentPage === "return") {
    return (
      <div className="app">
        <header className="topbar">
          <div>
            <h1>TaxFlow AI</h1>
            <p>AI-assisted tax return review</p>
          </div>

          <div className="reviewer">
            <div className="reviewer-circle">SB</div>
            <div>
              <strong>Sandya Bethina</strong>
              <span>Tax Technology Reviewer</span>
            </div>
          </div>
        </header>

        <main className="return-page">
          <button
            type="button"
            className="back-button"
            onClick={() => {
              setCurrentPage("dashboard");
              setSuccessMessage("");
              setSearchTerm("");
              setFieldFilter("all");
            }}
          >
            ← Back to dashboard
          </button>

          <section className="return-header">
            <div>
              <p className="small-heading">2025 FORM 1040</p>
              <h2>Emily Carter</h2>
              <p>Individual tax return review</p>
            </div>

            <div className="return-progress">
              <span
                className={
                  isReviewFinalized || reviewPercentage === 100
                    ? "complete-status-label"
                    : "status-label"
                }
              >
                {isReviewFinalized
                  ? "Ready to file"
                  : reviewPercentage === 100
                    ? "Ready to finalize"
                    : "Review required"}
              </span>

              <strong>{reviewPercentage}% reviewed</strong>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${reviewPercentage}%` }}
                />
              </div>
            </div>
          </section>

          {successMessage && (
            <div className="success-message" role="status">
              ✓ {successMessage}
            </div>
          )}

          <section className="review-summary-card">
            <div className="review-summary-heading">
              <div>
                <p className="small-heading">REVIEW SUMMARY</p>
                <h3>
                  {isReviewFinalized
                    ? "Return ready for filing"
                    : reviewPercentage === 100
                      ? "All required fields reviewed"
                      : "Review still in progress"}
                </h3>
              </div>

              <div
                className={`summary-status-icon ${
                  reviewPercentage === 100 ? "summary-complete-icon" : ""
                }`}
              >
                {reviewPercentage === 100 ? "✓" : reviewedFields}
              </div>
            </div>

            <div className="review-summary-stats">
              <div>
                <span>Reviewed</span>
                <strong>
                  {reviewedFields} / {allFields.length}
                </strong>
              </div>

              <div>
                <span>Verified</span>
                <strong>{verifiedCount}</strong>
              </div>

              <div>
                <span>Human corrected</span>
                <strong>{correctedCount}</strong>
              </div>

              <div>
                <span>Locked calculation</span>
                <strong>{lockedCount}</strong>
              </div>
            </div>

            <div className="finalize-section">
              <div>
                {isReviewFinalized ? (
                  <>
                    <strong>Final review completed</strong>
                    <p>
                      Audit trail saved. The return is now ready for the
                      filing process.
                    </p>
                  </>
                ) : canFinalize ? (
                  <>
                    <strong>Ready for final confirmation</strong>
                    <p>
                      All required fields have been reviewed. Finalize the
                      review to move this return to Ready to file.
                    </p>
                  </>
                ) : (
                  <>
                    <strong>
                      {needsReviewCount} field requires attention
                    </strong>
                    <p>
                      Approve or correct all remaining fields before
                      finalizing this return.
                    </p>
                  </>
                )}
              </div>

              <button
                type="button"
                className="finalize-button"
                disabled={!canFinalize}
                onClick={openFinalizeConfirmation}
              >
                {isReviewFinalized
                  ? "Review finalized"
                  : "Finalize review"}
              </button>
            </div>
          </section>

          <section className="review-layout">
            <div className="tax-fields-panel">
              <div className="panel-heading">
                <div>
                  <h3>Tax return fields</h3>
                  <p>
                    Search or filter fields, then select one to review its
                    source, confidence and history.
                  </p>
                </div>
              </div>

              <div className="field-tools">
                <div className="field-search">
                  <span className="search-icon">⌕</span>

                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => {
                      setSearchTerm(event.target.value);
                      setSuccessMessage("");
                    }}
                    placeholder="Search fields, forms or statuses..."
                    aria-label="Search tax return fields"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      className="clear-search-button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear field search"
                    >
                      ×
                    </button>
                  )}
                </div>

                <div
                  className="field-filters"
                  aria-label="Filter tax return fields"
                >
                  {fieldFilterOptions.map((filter) => (
                    <button
                      type="button"
                      key={filter.id}
                      className={`filter-button ${
                        fieldFilter === filter.id ? "active-filter" : ""
                      }`}
                      onClick={() => {
                        setFieldFilter(filter.id);
                        setSuccessMessage("");
                      }}
                    >
                      {filter.label}
                      <span>{getFieldFilterCount(filter.id)}</span>
                    </button>
                  ))}
                </div>

                <div className="filter-results-summary">
                  <span>
                    Showing {filteredFields.length} of {allFields.length} fields
                  </span>

                  {(searchTerm || fieldFilter !== "all") && (
                    <button
                      type="button"
                      onClick={clearSearchAndFilters}
                    >
                      Clear all
                    </button>
                  )}
                </div>
              </div>

              <div className="field-table">
                <div className="field-table-heading">
                  <span>Field</span>
                  <span>Value</span>
                  <span>AI confidence</span>
                  <span>Human status</span>
                </div>

                {filteredFields.length > 0 ? (
                  filteredFields.map((field) => (
                    <button
                      type="button"
                      key={field.id}
                      className={`field-row ${
                        selectedField === field.id ? "selected-field" : ""
                      }`}
                      onClick={() => selectField(field.id)}
                    >
                      <div>
                        <strong>{field.name}</strong>
                        <small>{field.formLine}</small>
                      </div>

                      <strong>{field.value}</strong>

                      <span className={field.confidenceClass}>
                        {field.confidence}
                      </span>

                      <span className={field.statusClass}>
                        {field.status}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="empty-fields-message">
                    <div className="empty-search-icon">⌕</div>
                    <h4>No matching tax fields</h4>
                    <p>
                      Try a different search word or clear the current
                      filter.
                    </p>

                    <button
                      type="button"
                      className="secondary-button"
                      onClick={clearSearchAndFilters}
                    >
                      Clear search and filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            <aside className="source-panel">
              <div className="source-panel-heading">
                <div>
                  <p className="small-heading">SELECTED FIELD</p>
                  <h3>{activeField.name}</h3>
                </div>

                <span className="ai-label">{activeField.aiLabel}</span>
              </div>

              <div className="source-summary">
                <p>Current return value</p>
                <strong>{activeField.value}</strong>
              </div>

              <div className="document-preview">
                <div className="document-header">
                  <div>
                    <span className="document-form-name">
                      {activeField.sourceType}
                    </span>
                    <h4>{activeField.documentTitle}</h4>
                  </div>

                  <div className="document-page">
                    <span>Tax year {activeField.taxYear}</span>
                    <strong>{activeField.page}</strong>
                  </div>
                </div>

                <div className="document-information">
                  <div>
                    <span>Payer or organization</span>
                    <strong>{activeField.organization}</strong>
                    <small>{activeField.payerId}</small>
                  </div>

                  <div>
                    <span>Recipient</span>
                    <strong>{activeField.recipient}</strong>
                    <small>{activeField.recipientId}</small>
                  </div>
                </div>

                {activeField.calculation ? (
                  <div className="calculation-card">
                    <p className="document-box-label">
                      {activeField.sourceSection}
                    </p>

                    {activeField.calculation.map((item) => (
                      <div
                        className={`calculation-row ${
                          item.total ? "calculation-total" : ""
                        }`}
                        key={item.label}
                      >
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="document-highlight">
                    <div>
                      <span className="document-box-label">
                        {activeField.sourceSection}
                      </span>
                      <p>{activeField.sourceDescription}</p>
                    </div>

                    <strong>{activeField.sourceValue}</strong>
                  </div>
                )}

                <div className="document-footer">
                  <span>Source evidence</span>
                  <strong>
                    Exact section highlighted for reviewer comparison
                  </strong>
                </div>
              </div>

              <div className="ai-explanation">
                <h4>How this value was determined</h4>
                <p>{activeField.explanation}</p>

                <div className="confidence-box">
                  <div>
                    <span>AI confidence</span>
                    <strong>{activeField.confidence}</strong>
                  </div>
                  <p>{activeField.confidenceDetail}</p>
                </div>
              </div>

              {renderFieldAction()}

              <div className="audit-history">
                <h4>Review history</h4>

                {activeField.history.map((entry, index) => (
                  <div
                    className="history-entry"
                    key={`${entry}-${index}`}
                  >
                    <div className="history-marker">
                      <span className="history-dot" />

                      {index < activeField.history.length - 1 && (
                        <span className="history-line" />
                      )}
                    </div>

                    <div>
                      <span className="history-step">
                        Step {index + 1}
                      </span>
                      <p>{entry}</p>
                    </div>
                  </div>
                ))}

                {isReviewFinalized && (
                  <div className="history-entry">
                    <div className="history-marker">
                      <span className="history-dot final-history-dot" />
                    </div>

                    <div>
                      <span className="history-step">Final step</span>
                      <p>
                        Sandya Bethina finalized the return review and moved
                        it to Ready to file.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </section>
        </main>

        {isCorrectionOpen && (
          <div className="modal-backdrop">
            <div
              className="correction-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="correction-title"
            >
              <div className="modal-heading">
                <div>
                  <p className="small-heading">HUMAN CORRECTION</p>
                  <h3 id="correction-title">
                    Correct {activeField.name}
                  </h3>
                </div>

                <button
                  type="button"
                  className="modal-close-button"
                  onClick={closeCorrectionPopup}
                  aria-label="Close correction popup"
                >
                  ×
                </button>
              </div>

              <p className="modal-description">
                Update the return value and record why the correction was
                made.
              </p>

              <form onSubmit={saveCorrection}>
                <div className="form-group">
                  <label>Current AI value</label>
                  <div className="read-only-value">
                    {activeField.value}
                  </div>
                </div>

                <div className="form-group">
                  <label>Highlighted source value</label>
                  <div className="read-only-value source-read-only-value">
                    {activeField.sourceValue}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="corrected-value">
                    Corrected return value
                  </label>

                  <div className="money-input">
                    <span>$</span>
                    <input
                      id="corrected-value"
                      type="number"
                      min="0"
                      step="0.01"
                      value={correctedValue}
                      onChange={(event) =>
                        setCorrectedValue(event.target.value)
                      }
                      placeholder="Enter corrected amount"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="correction-reason">
                    Reason for correction
                  </label>

                  <select
                    id="correction-reason"
                    value={correctionReason}
                    onChange={(event) =>
                      setCorrectionReason(event.target.value)
                    }
                  >
                    <option value="">Select a reason</option>
                    <option value="OCR extraction error">
                      OCR extraction error
                    </option>
                    <option value="Incorrect source mapping">
                      Incorrect source mapping
                    </option>
                    <option value="Calculation error">
                      Calculation error
                    </option>
                    <option value="Client clarification">
                      Client clarification
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="correction-note">
                    Reviewer note <span>Optional</span>
                  </label>

                  <textarea
                    id="correction-note"
                    rows="4"
                    value={correctionNote}
                    onChange={(event) =>
                      setCorrectionNote(event.target.value)
                    }
                    placeholder="Explain what you checked or changed."
                  />
                </div>

                {formError && (
                  <p className="form-error" role="alert">
                    {formError}
                  </p>
                )}

                <div className="modal-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={closeCorrectionPopup}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="approve-button">
                    Save correction
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {isFinalizeOpen && (
          <div className="modal-backdrop">
            <div
              className="finalize-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="finalize-title"
            >
              <div className="finalize-icon">✓</div>

              <p className="small-heading">FINAL CONFIRMATION</p>
              <h3 id="finalize-title">Finalize Emily Carter’s review?</h3>

              <p className="finalize-description">
                This confirms that all required fields have been reviewed.
                The return will move to Ready to file and become read-only.
              </p>

              <div className="finalize-checklist">
                <div>
                  <span>✓</span>
                  <p>All 4 return fields reviewed</p>
                </div>

                <div>
                  <span>✓</span>
                  <p>Source evidence remains available</p>
                </div>

                <div>
                  <span>✓</span>
                  <p>Human corrections are recorded in the audit trail</p>
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => setIsFinalizeOpen(false)}
                >
                  Continue reviewing
                </button>

                <button
                  type="button"
                  className="approve-button"
                  onClick={finalizeReview}
                >
                  Confirm and finalize
                </button>
              </div>
            </div>
          </div>
        )}

        {isCompletionOpen && (
          <div className="modal-backdrop">
            <div
              className="completion-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="completion-title"
            >
              <div className="completion-check">✓</div>

              <p className="small-heading">REVIEW COMPLETED</p>
              <h3 id="completion-title">Emily Carter is ready to file</h3>

              <p>
                The return review was completed successfully. The audit trail
                and source-document references have been preserved.
              </p>

              <div className="completion-details">
                <div>
                  <span>Return ID</span>
                  <strong>TX-2025-00124</strong>
                </div>

                <div>
                  <span>Completed by</span>
                  <strong>Sandya Bethina</strong>
                </div>

                <div>
                  <span>Workflow status</span>
                  <strong>Ready to file</strong>
                </div>
              </div>

              <button
                type="button"
                className="completion-button"
                onClick={closeCompletionAndReturn}
              >
                Return to dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <h1>TaxFlow AI</h1>
          <p>AI-assisted tax return review</p>
        </div>

        <div className="reviewer">
          <div className="reviewer-circle">SB</div>
          <div>
            <strong>Sandya Bethina</strong>
            <span>Tax Technology Reviewer</span>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome-section">
        <p className="small-heading">CPA WORKSPACE</p>
        <h2>Tax Return Review Dashboard</h2>
        <p>
        Review client returns, check AI-generated values, and complete the next required action.
        </p>
        </section>

        <section className="summary-grid">
          {dashboardFilters
            .filter((filter) => filter.id !== "all")
            .map((filter) => (
              <button
                type="button"
                key={filter.id}
                className={`summary-card summary-card-button ${
                  dashboardFilter === filter.id
                    ? "active-summary-card"
                    : ""
                }`}
                onClick={() => setDashboardFilter(filter.id)}
              >
                <div className="summary-card-top">
                  <p>{filter.title}</p>

                  {dashboardFilter === filter.id && (
                    <span className="selected-summary-label">
                      Selected
                    </span>
                  )}
                </div>

                <h3>{filter.count}</h3>
                <span>{filter.description}</span>
              </button>
            ))}
        </section>

        <section className="priority-section">
          <div className="section-heading dashboard-section-heading">
            <div>
              <p className="small-heading">CLIENT WORK QUEUE</p>
              <h2>{selectedDashboardFilter.title}</h2>
              <p>
                Showing representative client returns for this prototype.
              </p>
            </div>

            <div className="dashboard-list-controls">
              <span>
                {filteredDashboardReturns.length} visible returns
              </span>

              {dashboardFilter !== "all" && (
                <button
                  type="button"
                  onClick={() => setDashboardFilter("all")}
                >
                  View all
                </button>
              )}
            </div>
          </div>

          <div className="dashboard-return-list">
            {filteredDashboardReturns.map((taxReturn) => (
              <article className="dashboard-return-card" key={taxReturn.id}>
                <div className="dashboard-return-main">
                  <div className="client-heading">
                    <h3>{taxReturn.clientName}</h3>
                    <span className={taxReturn.priorityClass}>
                      {taxReturn.priority}
                    </span>
                  </div>

                  <p className="return-type">{taxReturn.returnType}</p>

                  <div className="next-action">
                    <span>Next action</span>
                    <strong>{taxReturn.nextAction}</strong>
                  </div>
                </div>

                <div className="dashboard-return-meta">
                  <span className={taxReturn.statusClass}>
                    {taxReturn.statusLabel}
                  </span>

                  <p>{taxReturn.details}</p>
                  <small>{taxReturn.dueDate}</small>

                  {taxReturn.canOpen ? (
                    <button
                      type="button"
                      className="open-return-button"
                      onClick={() => openClientReturn(taxReturn)}
                    >
                      Open return
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="preview-only-button"
                      disabled
                    >
                      Preview only
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="prototype-note">
            <strong>Prototype Scope</strong>
            <p>
              Emily Carter is the fully interactive return used to demonstrate
              source traceability, AI confidence, human approval, correction,
              locked calculations, audit history, and final review. The other
              fictional client returns demonstrate dashboard filtering and
              different workflow states.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;