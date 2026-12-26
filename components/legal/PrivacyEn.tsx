import LegalArticle, { LegalTable } from './LegalArticle';

/* The data and the retention times come from the code of Clowk auth. Change them here when they change there, in both languages. */
export default function PrivacyEn() {
  return (
    <LegalArticle title="Privacy Policy" updated="Last updated: December 26, 2026">
      <p>
        Clowk auth is the sign-in of other apps. If you came here from a sign-in page, you are signing in to an app that uses
        Clowk. This page says the main data that we keep, why, for how long, and how you can delete it.
      </p>

      <h2>1. Who decides about your data</h2>
      <LegalTable
        head={['Situation', 'Who decides', 'Role of Clowk']}
        rows={[
          [
            'You sign in to an app that uses Clowk',
            'The owner of the app (controller)',
            'Processor: we keep the data for the app and follow its settings',
          ],
          ['You have an account in the dashboard, at app.clowk.in', 'Clowk (controller)', 'Controller'],
        ]}
      />
      <p>The app gets the data of your sign-in. What it does with that data is in its own privacy policy, not in this one.</p>

      <h2>2. Main data we keep when you sign in to an app</h2>
      <LegalTable
        head={['Data', 'Why', 'For how long']}
        rows={[
          ['Name, email and photo', 'To identify you in the app', 'While your account in the app exists'],
          [
            'Identifier and tokens of the social account (Google, GitHub, X, Apple or Facebook)',
            'To link the social account to your sign-in and, for Apple, to undo that link when you delete the account',
            'While your account in the app exists',
          ],
          [
            'Sessions: date and time, IP address, browser and sign-in method',
            'Security: to tell you about a new sign-in and to let sessions be ended',
            'While your account in the app exists, even after you sign out',
          ],
          [
            'Two-step verification, if you turn it on',
            'To check the code. The key is encrypted and the recovery codes are hashed',
            'Until it is turned off',
          ],
          [
            'Record of the notices sent to the app, with your email, name and, for a sign-in, IP address',
            'To tell the app about a sign-in, a new account or a deleted account, and to repeat a notice that failed',
            'While the app keeps that notice channel. It can stay after your account is deleted',
          ],
        ]}
      />
      <ul>
        <li>
          From social accounts, we ask only for what the sign-in needs, such as name, email and photo. An app can ask for more
          permissions. The page of the provider then shows them before you accept.
        </li>
        <li>An app can let people in without an account. We then create an anonymous user, without your email, that is deleted after the time the app chooses.</li>
      </ul>

      <h2>3. Cookies</h2>
      <p>We use only the cookies that make the sign-in work. The sign-in pages have no advertising or analytics cookies.</p>
      <LegalTable
        head={['Cookie', 'Why', 'Duration']}
        rows={[
          ['Session', 'To keep the sign-in going and to protect the forms', 'Until you close the browser or the session ends'],
          ['Last social sign-in', 'To mark the button you used, such as Google. It has only the name of the provider', '1 year'],
          ['Language', 'To remember the language, when the app chooses one', '1 year'],
        ]}
      />

      <h2>4. Who we share data with</h2>
      <ul>
        <li><strong>The app you sign in to</strong> gets the data of your sign-in.</li>
        <li>
          <strong>The provider of the social account</strong> knows that you signed in with it. What it does with that is in its
          own policy.
        </li>
        <li>
          <strong>Companies that work for us</strong> host, protect and send the emails of the service. They process the data
          only for that work.
        </li>
        <li>
          <strong>Have I Been Pwned</strong>, if the app turns on the protection against leaked passwords. We send only the
          first 5 characters of the hash of the password, never the password or your email.
        </li>
        <li><strong>Authorities</strong>, when the law requires it.</li>
      </ul>
      <p>We do not sell data, and we do not use it for advertising or to build profiles.</p>

      <h2>5. Accounts in the Clowk dashboard</h2>
      <p>For people who create an account at app.clowk.in, we also keep:</p>
      <ul>
        <li>the organizations, apps and settings that you add, with the secret keys encrypted;</li>
        <li>the plan, the payments and the invoices. Billing goes through ContaGorda Pay;</li>
        <li>the messages that you write to us.</li>
      </ul>
      <p>
        The dashboard and our emails load a font from Google Fonts, so Google gets your IP address. When you delete the
        account, you have 30 days to change your mind. After that, the data is deleted.
      </p>

      <h2>6. Brazil: LGPD</h2>
      <p>
        In the apps, the owner of the app sets the legal basis. For dashboard accounts, we process data to perform the contract
        (art. 7, V, of Law 13.709/2018), for our legitimate interest in the security of the service (art. 7, IX), and to
        comply with legal duties, such as tax ones (art. 7, II).
      </p>
      <p>
        You can ask for confirmation of the processing, access, correction, anonymization, blocking or deletion, portability,
        and information about who got your data (art. 18). You can also complain to the ANPD. The servers can be outside
        Brazil. The transfer then follows articles 33 to 36 of the LGPD.
      </p>

      <h2>7. Other countries</h2>
      <p>
        We offer the rights to know, access, correct, take and delete your data to everyone, wherever they live. This includes
        people protected by the GDPR, in the European Union, and by the CCPA, in California. We do not sell or share personal
        information for advertising, and we do not treat you differently for using these rights.
      </p>

      <h2>8. How to delete your data or use your rights</h2>
      <ul>
        <li>
          <strong>You signed in to an app:</strong> talk to the owner of the app. They can see, correct and delete your account.
          If they do not answer, write to us and we help you reach them.
        </li>
        <li><strong>You have a dashboard account:</strong> delete it under Security, in the settings, or write to us.</li>
      </ul>
      <p>
        Our contact for privacy is <a href="mailto:support@clowk.in">support@clowk.in</a>. We can ask you to confirm your email
        before we answer.
      </p>

      <h2>9. Security</h2>
      <p>
        Traffic is encrypted. A backup can keep a copy of deleted data until it is replaced. No system is perfectly secure, and we do not promise that.
      </p>

      <h2>10. Other products</h2>
      <p>
        This page covers Clowk auth. <a href="https://voodu.clowk.in/privacy/">voodu</a> and{' '}
        <a href="https://bitspeak.clowk.in/privacy/">bitspeak</a> have their own privacy policies.
      </p>

      <h2>11. Changes</h2>
      <p>If this page changes, the date at the top changes too. We tell you about important changes by email or in the dashboard.</p>
    </LegalArticle>
  );
}
