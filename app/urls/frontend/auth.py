from flask import Blueprint, render_template, redirect, url_for

frontend_bp = Blueprint("frontend", __name__, template_folder="../../templates")


@frontend_bp.route("/", methods=["GET"])
def landing():
    return render_template("landing.html")  # Uses base_auth.html


@frontend_bp.route("/register", methods=["GET"])
def register():
    return render_template("register.html")  # Uses base_auth.html


@frontend_bp.route("/reset-password", methods=["GET"])
def reset_password_request():
    return render_template("reset_password_request.html")  # Uses base_auth.html


@frontend_bp.route("/api/auth/reset-password-confirm/<token>", methods=["GET"])
def reset_password_confirm(token):
    return render_template(
        "reset_password_confirm.html", token=token
    )  # Uses base_auth.html


@frontend_bp.route("/dashboard", methods=["GET"])
def dashboard():
    return render_template("dashboard.html")  # Uses base.html


@frontend_bp.route("/logout", methods=["GET"])
def logout():
    return redirect(url_for("frontend.landing"))


@frontend_bp.route("/wallets", methods=["GET"])
def wallets():
    return render_template("wallets.html")  # Uses base.html


@frontend_bp.route("/categories", methods=["GET"])
def categories():
    return render_template("categories.html")  # Uses base.html


@frontend_bp.route("/transactions", methods=["GET"])
def transactions():
    return render_template("transactions.html")  # Uses base.html


@frontend_bp.route("/budgets", methods=["GET"])
def budgets():
    return render_template("budgets.html")  # Uses base.html


@frontend_bp.route("/recurring-transactions", methods=["GET"])
def recurring_transactions():
    return render_template("recurring_transactions.html")  # Uses base.html


@frontend_bp.route("/reports", methods=["GET"])
def reports():
    return render_template("reports.html")  # Uses base.html


@frontend_bp.route("/profile", methods=["GET"])
def profile():
    return render_template("profile.html")  # Uses base.html
