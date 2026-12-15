import { useActionState } from "react";
import supabase from "../supabase-client";

export default function Form({ metrics }) {
  const [error, submitAction, isPending] = useActionState(actionFunction);

  async function actionFunction(previousState, formData) {
    console.log(previousState);
    const newDeal = {
      name: formData.get("name"),
      value: formData.get("value"),
    };

    console.log("data coming", newDeal);

    // add data to supabase

    const { error } = await supabase.from("sales_deal").insert(newDeal);

    if (error) {
      console.error("Error", error);
      throw new Error(
        error?.message || "An error occurred while submitting the form.",
      );
    }

    return null;
  }
  null; // Initial state
  const GenerateUsers = () => {
    const uniqueUsers = [...new Set(metrics.map((item) => item.name))];

    return uniqueUsers.map((name, index) => (
      <option key={index} value={name}>
        {name}
      </option>
    ));
  };
  return (
    <>
      <form action={submitAction} className="sales-form">
        <div className="form-header">
          <h2>Add Sales Record</h2>
          <p>Enter employee sales information below.</p>
        </div>

        {error && (
          <div className="form-error" role="alert">
            <span>!</span>
            {error?.message || "An error occurred while submitting the form."}
          </div>
        )}

        <div className="form-group">
          <label htmlFor="name">Employee Name</label>

          {/* <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter employee name"
            required
            disabled={isPending}
          /> */}

          <select
            id="name"
            name="name"
            disabled={isPending}
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select an employee
            </option>
            {GenerateUsers()}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="value">Sales Value</label>

          <div className="input-wrapper">
            <span className="currency-symbol">₹</span>
            <input
              id="value"
              type="number"
              name="value"
              placeholder="Enter sales amount"
              min="1"
              required
              disabled={isPending}
            />
          </div>
          <small>Enter the total sales amount.</small>
        </div>

        <button type="submit" className="submit-btn" disabled={isPending}>
          {isPending ? (
            <>
              <span className="spinner"></span>
              Saving...
            </>
          ) : (
            "Add Sales Record →"
          )}
        </button>
      </form>
    </>
  );
}
