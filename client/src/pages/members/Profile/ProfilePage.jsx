import { observer } from "mobx-react-lite";
import { Context } from "../../../main";
import { useContext } from "react";
import defaultAvatar from "../../../assets/default-avatar-icon.jpg";
import Layout from "../../../components/layout/Layout";
import styles from "./ProfilePage.module.css";

const ProfilePage = observer(() => {
  const { authStore } = useContext(Context);
  const user = authStore.user;

  const fullName = [user.name, user.surname].filter(Boolean).join(" ");

  return (
    <Layout>
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.cover}>
            <div className={styles.avatarWrap}>
              <img
                className={styles.avatar}
                src={user.avatar ?? defaultAvatar}
                alt={user.username}
              />
            </div>
          </div>

          <div className={styles.body}>
            <p className={styles.username}>@{user.username}</p>
            {fullName && <p className={styles.fullName}>{fullName}</p>}

            <div className={styles.infoList}>
              {fullName && (
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Full name</span>
                  <span className={styles.infoValue}>{fullName}</span>
                </div>
              )}
              <div className={styles.infoRow}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{user.email}</span>
              </div>
              <button
                className={styles.logoutRow}
                onClick={() => authStore.logout()}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
});

export default ProfilePage;
