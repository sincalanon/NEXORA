"""PyInstaller entry point: double-click opens the native desktop window."""
if __name__ == "__main__":
    # PyInstaller's override routes worker/resource-tracker invocations away
    # from desktop startup. Dependencies can spawn these helpers on macOS too.
    from multiprocessing import freeze_support

    freeze_support()

    import sys

    if sys.argv[1:] == ["--sync-recovery-verify"]:
        from camoufox_pm.sync.recovery import recovery_worker_main

        raise SystemExit(recovery_worker_main())

    # The SDK re-enters sys.executable with this exact module and exchanges
    # JSON over pipes. A frozen executable otherwise opens another desktop.
    # Camoucat (formerly Camoucat) names the module after itself; keep the old
    # name for helpers spawned by an older launcher.
    if len(sys.argv) == 3 and sys.argv[1] == "-m" and sys.argv[2] in (
        "camoucore.camoucat.host_rendering",
        "camoucore.camoufox.host_rendering",
    ):
        import runpy

        runpy.run_module(sys.argv[2], run_name="__main__")
        raise SystemExit(0)

    from camoufox_pm.desktop import finish_packaged_desktop, main

    main()
    finish_packaged_desktop()
