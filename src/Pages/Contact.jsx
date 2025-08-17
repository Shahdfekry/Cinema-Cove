import styles from "../Styles/staticPages.module.css";

function Contact() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Contact Us</h1>
        <p>If you have any questions or inquiries, feel free to reach out!</p>
        <p>
          <strong>Email:</strong> contact@example.com
        </p>
        <p>
          <strong>Phone:</strong> +1 (555) 123-4567
        </p>
        <p>
          <strong>Address:</strong> 123 Main St, Anytown, USA
        </p>
      </div>
    </div>
  );
}

export default Contact;
