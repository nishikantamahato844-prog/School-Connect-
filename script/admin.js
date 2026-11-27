
let pendingCount = 2;

function updateDashboard() {
    document.getElementById("pendingCount").textContent =
        pendingCount;

    document.getElementById("requestBadge").textContent =
        pendingCount + " Pending";

    if (pendingCount === 0) {
        document.getElementById("emptyRequests").style.display =
            "block";
    }
}

function approveRequest(id) {
    const confirmApproval = confirm(
        "Are you sure you want to approve this request?"
    );

    if (!confirmApproval) return;

    document.getElementById(id).remove();

    pendingCount--;
    updateDashboard();

    alert("Request approved in this demo!");
}

function rejectRequest(id) {
    const confirmRejection = confirm(
        "Are you sure you want to reject this request?"
    );

    if (!confirmRejection) return;

    document.getElementById(id).remove();

    pendingCount--;
    updateDashboard();

    alert("Request rejected in this demo!");
}
