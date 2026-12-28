#!/usr/bin/env python3
"""Force-close all Camoucat browser processes.

Emergency cleanup for browsers left running after a crash. Run:

    uv run python scripts/kill_browsers.py
"""

import sys
import time

import psutil
from loguru import logger


def _find_camoufox_processes() -> list[psutil.Process]:
    """Return every running process that looks like Camoucat."""
    processes = []
    for proc in psutil.process_iter(["pid", "name", "cmdline"]):
        try:
            name = (proc.info["name"] or "").lower()
            cmdline = " ".join(proc.info["cmdline"] or []).lower()
            if any(browser in name or browser in cmdline for browser in ("camoufox", "camoucat")):
                processes.append(proc)
        except (psutil.NoSuchProcess, psutil.AccessDenied, psutil.ZombieProcess):
            continue
    return processes


def kill_camoufox_processes() -> int:
    """Terminate all Camoucat processes; force-kill any survivors."""
    processes = _find_camoufox_processes()
    if not processes:
        logger.info("No Camoucat processes found")
        return 0

    logger.info(f"Found {len(processes)} Camoucat processes")
    killed = 0
    for proc in processes:
        try:
            proc.terminate()
            killed += 1
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    time.sleep(3)

    for proc in processes:
        try:
            if proc.is_running():
                proc.kill()
        except psutil.NoSuchProcess:
            continue

    logger.info(f"Terminated {killed} Camoucat processes")
    return killed


def main() -> None:
    try:
        killed = kill_camoufox_processes()
        print(f"Terminated {killed} processes" if killed else "No active Camoucat processes found")
    except KeyboardInterrupt:
        print("Interrupted")
        sys.exit(1)


if __name__ == "__main__":
    main()
