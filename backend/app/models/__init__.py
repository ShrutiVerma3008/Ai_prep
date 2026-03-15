# Import all models for Alembic autogeneration
from app.models.user import User
from app.models.interview import MockInterview
from app.models.problem import DSAProblem
from app.models.problem_attempt import UserProblemAttempt
from app.models.resume import Resume

__all__ = ["User", "MockInterview", "DSAProblem", "UserProblemAttempt", "Resume"]
