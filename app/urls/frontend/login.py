from flask import Blueprint, render_template, redirect, url_for, request, flash, jsonify
from app.utils.logger import logger

f_auth_bp = Blueprint("auth_views", __name__, url_prefix="")


@f_auth_bp.route("/")
def index():
    return redirect(url_for("auth_views.login"))


@f_auth_bp.route("/login")
def login():
    return render_template("auth/login.html")


@f_auth_bp.route("/register")
def register():
    return render_template("auth/register.html")


@f_auth_bp.route("/dashboard")
def dashboard():
    return render_template("dashboard.html")
