import './ScientificReport.css'

function ScientificReport() {
  return (
    <div className="report-wrapper">
      <article className="report">
        <div className="report__corner-accent" />

        {/* Portada Académica */}
        <header className="report__cover">
          <span className="report__eyebrow">Scientific Research &amp; Systems Architecture</span>
          <h2 className="report__main-title font-display">
            Interactive Web Prototype &amp; Event Handling Report
          </h2>


        </header>

        {/* Sección 01 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">01</span> Introduction
          </h3>
          <p className="report__text">
            The evolution of single-page applications (SPAs) has redefined user interaction standards. To achieve seamless responsiveness, interfaces must process complex asynchronous feedback flows directly inside the runtime environment. Under this framework, front-end validation acts as a fundamental defense barrier, protecting expensive computational layers.
          </p>
          <p className="report__text">
            This technical report analyzes the event-driven lifecycle within the React architecture. It explores the conceptual model of Synthetic Events and discusses how delegating event processing to a single root listener optimizes system memory.
          </p>
        </section>

        {/* Sección 02 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">02</span> Event Fundamentals in Web Interfaces
          </h3>
          <p className="report__text">
            A web event represents an asynchronous signal dispatched by the rendering engine when an actor mutates the state of the document object model (DOM). These signals, such as mouse moves, keyboard presses, or state changes, trigger execution threads that modify the interface.
          </p>

          <div className="report__callout">
            <h4 className="report__callout-title">Core Impact of Event-Driven Systems:</h4>
            <ul className="report__list">
              <li><strong>Asynchronous Thread Management:</strong> Prevents page freezing during expensive input processes.</li>
              <li><strong>State Syncing:</strong> Seamlessly binds inputs to internal reactive states.</li>
              <li><strong>Interactive Loops:</strong> Provides immediate visual feedback, matching high-end design paradigms.</li>
            </ul>
          </div>
        </section>

        {/* Sección 03 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">03</span> Native DOM Events vs React Synthetic Events
          </h3>
          <p className="report__text">
            <strong>Native DOM Events</strong> are processed directly by browser layout engines (Blink, WebKit, Gecko). Because vendor specifications differ, native event listeners require custom polyfills and conditional branches to run consistently across all environments.
          </p>
          <p className="report__text">
            React avoids cross-browser issues by using a unified wrapper: the <strong>SyntheticEvent</strong>. Instead of attaching a listener to every DOM node, React registers a single event handler at the application root. When an event fires, React wraps the native signal in a normalized, cross-browser object.
          </p>

          <div className="report__table-wrap">
            <table className="report__table">
              <thead>
                <tr>
                  <th>Evaluation Aspect</th>
                  <th>Native DOM Events</th>
                  <th>React Synthetic Events</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="report__table-aspect">Listener Delegation</td>
                  <td>Mounted on individual elements, leading to high memory overhead.</td>
                  <td>Delegated to a single handler at the root of the virtual document.</td>
                </tr>
                <tr>
                  <td className="report__table-aspect">Naming Convention</td>
                  <td>Lowercase (e.g., <code className="font-mono">onclick</code>, <code className="font-mono">onchange</code>).</td>
                  <td className="report__table-highlight font-mono">CamelCase (e.g., <code>onClick</code>, <code>onChange</code>).</td>
                </tr>
                <tr>
                  <td className="report__table-aspect">Browser Compatibility</td>
                  <td>Inconsistent behavior. Highly browser-dependent.</td>
                  <td>Fully normalized. Behaves identically across Safari, Chrome, Firefox, and Edge.</td>
                </tr>
                <tr>
                  <td className="report__table-aspect">Memory Management</td>
                  <td>Poor scalability in deep layouts or large lists.</td>
                  <td>Highly optimized. Avoids garbage collection spikes.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Sección 04 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">04</span> Computational Benefits of Client Validation
          </h3>
          <p className="report__text">
            In legacy server-side architectures, user input validation required a full page post-back. This round-trip process was highly inefficient, as it forced remote servers to process invalid payloads.
          </p>
          <p className="report__text">
            Performing real-time, client-side validation on controlled components creates an interactive protective barrier:
          </p>

          <div className="report__duo-cards">
            <div className="report__duo-card report__duo-card--dark">
              <h4 className="report__duo-card-title report__duo-card-title--lime">Resource Preservation</h4>
              <p className="report__duo-card-text">
                Client-side validation blocks invalid, incomplete, or corrupted data payloads <em>before</em> they can initiate any network requests. This prevents wasteful database queries and saves server CPU cycles and RAM.
              </p>
            </div>
            <div className="report__duo-card report__duo-card--light">
              <h4 className="report__duo-card-title report__duo-card-title--dark">Network Traffic Reduction</h4>
              <p className="report__duo-card-text report__duo-card-text--muted">
                Filtering out invalid requests keeps API gateways clear and responsive, ensuring that remote compute nodes stay available to handle legitimate traffic.
              </p>
            </div>
          </div>
        </section>

        {/* Sección 05 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">05</span> Prototype Behavior Analysis
          </h3>
          <p className="report__text">
            The interactive lab sandbox handles user inputs and DOM events according to these structured criteria:
          </p>

          <div className="report__behavior-list">
            <div className="report__behavior-item">
              <strong>onChange:</strong> Triggers on every physical keystroke. The event updates our single source of truth in real time, instantly running inline validation functions.
            </div>
            <div className="report__behavior-item">
              <strong>onFocus &amp; onBlur:</strong> Tracks element focus. Entering an input field reveals its helper text; leaving the field hides the instructions and triggers immediate validation error styling if requirements are not met.
            </div>
            <div className="report__behavior-item">
              <strong>onKeyDown:</strong> Intercepts physical keypresses. If the system detects the <code className="report__code font-mono">&quot;Enter&quot;</code> key, it fires a warning notification to prevent accidental form submission.
            </div>
            <div className="report__behavior-item">
              <strong>onMouseEnter &amp; onMouseMove:</strong> Calculates the pointer&apos;s coordinates relative to the element container. This relative coordinate data is used to render a custom radial light glow effect.
            </div>
            <div className="report__behavior-item">
              <strong>onDoubleClick:</strong> Protects administrative form states. Critical operations, such as resetting the form, require a double-click to prevent accidental data loss.
            </div>
            <div className="report__behavior-item">
              <strong>onSubmit &amp; e.preventDefault():</strong> Cancels the default browser form submission. By preventing a full-page reload, this ensures that all logged actions and states are preserved for runtime analysis.
            </div>
          </div>
        </section>

        {/* Sección 06 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">06</span> Conclusion
          </h3>
          <p className="report__text">
            Designing web interfaces around robust event-driven patterns significantly improves both runtime efficiency and end-user experiences. By wrapping native signals and delegating event processing, React provides high cross-browser compatibility and optimized memory management. Performing real-time, client-side validation on controlled inputs ensures responsive UI behavior while protecting server resources in high-volume, enterprise environments.
          </p>
        </section>

        {/* Sección 07 */}
        <section className="report__section">
          <h3 className="report__heading font-display">
            <span className="report__heading-num">07</span> References (APA 7th Edition)
          </h3>
          <div className="report__refs font-mono">
            <p>Flanagan, D. (2020). <em>JavaScript: The Definitive Guide</em> (7th ed.). O&apos;Reilly Media.</p>
            <p>Meta Open Source. (2026). <em>React Docs - SyntheticEvent Reference</em>. Meta Platforms, Inc. https://react.dev/reference/react-dom/components/common</p>
            <p>Nielsen, J. (1994). <em>Usability Engineering</em>. Morgan Kaufmann.</p>
            <p>W3C. (2025). <em>UI Events Specification</em>. World Web Consortium. https://www.w3.org/TR/uievents/</p>
          </div>
        </section>
      </article>
    </div>
  )
}

export default ScientificReport
