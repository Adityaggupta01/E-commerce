import React, { Fragment } from "react";
import { useSelector } from "react-redux";
import { Route, useNavigate } from "react-router-dom";

const ProtectedRoute = ({ isAdmin, component: Component, ...rest }) => {
  const { loading, isAuthenticated, user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  return (
    <Fragment>
      {loading === false && (
        <Route
          {...rest}
          element={
            isAuthenticated ? (
              isAdmin === true && user.role !== "admin" ? (
                navigate("/login")
              ) : (
                <Component />
              )
            ) : (
              navigate("/login")
            )
          }
        />
      )}
    </Fragment>
  );
};

export default ProtectedRoute;