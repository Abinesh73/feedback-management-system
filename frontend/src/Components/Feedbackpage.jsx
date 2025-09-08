import React, { useState } from "react";
import Form from "./Forms/Form";
import Feedback from "./Feedback/Feedback";

const FeedbackPage = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editFeedback, setEditFeedback] = useState(null);

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  const handleEdit = (fb) => {
    setEditFeedback(fb);
  };

  const handleUpdateComplete = () => {
    setEditFeedback(null);
    triggerRefresh();
  };

  return (
    <div>
      <Form
        refreshTrigger={refreshTrigger}
        onRefresh={triggerRefresh}
        editFeedback={editFeedback}
        onUpdateComplete={handleUpdateComplete}
      />
      <Feedback
        refreshTrigger={refreshTrigger}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default FeedbackPage;